export interface AssetTrendChartInterface {
  name: string
  drilldownId?: number
  data: AssetTrendChartDataInterface[]
}

export interface AssetTrendChartDataInterface {
  asset: number
  cost: number
  date: string
}
