import { Integration } from '@prisma/client'

export interface RecommenderInterface {
  fetchAll(jobInfoId: number, integration: Integration): Promise<any[]>
}
