export type ForecastCostInput = {
  orgId: number
  startDate: Date
  endDate: Date
  groupBy?: string
}

export type ForecastCostOutput = {
  sum: number
  provider: string
  datetime: Date
}
