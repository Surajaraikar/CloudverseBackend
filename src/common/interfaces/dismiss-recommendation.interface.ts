export interface DismissRecommendationInterface {
  dismiss(reason: string, orgId: number, recommendationId: number): Promise<any>
}
