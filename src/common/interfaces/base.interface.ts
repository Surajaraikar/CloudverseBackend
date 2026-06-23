import { Integration } from '@prisma/client'

export interface BaseInterface<T> {
  fetchAll(jobId: number, integration: Integration): Promise<T[]>

  syncToDb(orgId: number, jobInfoId: number, costData: T[])
}
