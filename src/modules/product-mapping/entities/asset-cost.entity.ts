export type PerspectiveCost = {
  trueCost?: number
  onDemandCost?: number
  savingsApplied?: number
  potentialSavings?: number
  id?: number
  name?: string
  assetName?: string
  assetId?: number
  integrationName?: string
  integrationId?: number
  category?: string
  hierarchyId?: number
  hierarchyName?: string
  hierarchyOwner?: string
  commonServiceTrueCost?: number
  perspectiveTrueCost?: number
  date?: Date
  rest?: number
  paas?: number
  compute?: number
  storage?: number
  network?: number
  tax?: number
  creditAllocation?: number
  commonCostAllocation?: number
  budget?: number
}

export type HierarchyPerspectiveCost = {
  id?: number
  name?: string
  owner?: string
  date?: Date
  totalCost?: number
  usageCost?: number
}

export type CostResult = {
  date: Date
  cost: number
}
