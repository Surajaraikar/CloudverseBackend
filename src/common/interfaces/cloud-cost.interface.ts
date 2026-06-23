import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'
import { Integration } from '@prisma/client'

export interface CloudCostInterface<T> {
  fetchAll(
    jobId: number,
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<T[]>

  syncToDb(orgId: number, jobInfoId: number, costData: T[])

  syncToDbByRegion?(orgId: number, jobInfoId: number, costData: T[])

  syncToDbByZone?(orgId: number, jobInfoId: number, costData: T[])

  syncToDbByDept?(orgId: number, jobInfoId: number, costData: T[])

  syncToDbByResourceType?(orgId: number, jobInfoId: number, costData: T[])

  syncToDbByIntegration?(orgId: number, jobInfoId: number, costData: T[])

  findByRegion?(orgId: number, dto: any)

  findByZone?(orgId: number, dto: any)

  findByDepartment?(orgId: number, dto: any)
}
