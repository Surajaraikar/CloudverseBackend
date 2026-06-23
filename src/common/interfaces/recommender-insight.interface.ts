export interface RecommenderInsightInterface {
  name?: string
  description?: string
  category?: string
  state?: string
  severity?: string
  location?: string
  insightSubtype?: string
  variant?: object
  recommenderInsightCloudId: string
  recommendation?:
    | {
        connect: Array<{ id: number }>
      }
    | undefined
}

export interface RecommenderInsightCreateInterface
  extends RecommenderInsightInterface {
  jobInfoId: number
  resourceDataId?: number
}
