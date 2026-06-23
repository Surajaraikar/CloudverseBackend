export interface ResourceMetricsToBigQueryInterface {
  type: string
  avgValue: number
  totalValue: number
  datetime: Date
  cloudId: string
  ingestedAt: Date | null
  updatedAt: Date
  jobInfo: {
    id: number
    integration: {
      provider: string
    }
  }
}

export interface EnrichedResourceMetricsWithVariant
  extends ResourceMetricsToBigQueryInterface {
  variant: object
}
