export interface CostInterface {
  id?: number
  jobInfoId: number
  cloudId: string
  amount: number
  amountInUsd?: number
  currencyUnit?: string
  usageQuantity?: number
  usageUnit?: string
  onDemandCost?: number
  isSavingsApplied?: boolean
}

export interface CostDailyInterface extends CostInterface {
  startDate: Date
  endDate: Date
}

export interface CostMonthlyInterface extends CostInterface {
  date: Date
}

export interface CostWeeklyInterface extends CostInterface {
  weekOfYear: number
  year: number
  startDate: Date
  endDate: Date
}

export interface CostQuarterlyInterface extends CostInterface {
  quarterOfYear: number
  year: number
  startDate: Date
  endDate: Date
}

export interface CostCommonInterface extends CostInterface {
  startDate: Date
  endDate: Date
  clusterId?: string
}

export interface CostBillingInterface extends Omit<CostInterface, 'cloudId'> {
  billingCycle: string
  date: Date
}

export interface CostServiceInterface {
  id?: number
  integrationId: number
  serviceName: string
  type?: string
  date: Date
  amount: number
  amountInUsd: number
  onDemandCost: number
  onDemandCostInUsd: number
  currencyUnit: string
  credit?: number
  discount?: number
  skuId?: string
}

export interface CostTagInterface {
  id?: number
  integrationId?: number
  date: Date
  tags?: any
  amount: number
  amountInUsd: number
  currencyUnit: string
  clusterId: string
  clusterNodeType?: string
  dbus?: number
  machineHours?: number
  region?: string
  workspaceId: string
  pullFromIntegrationId: number
  sku?: string
}
