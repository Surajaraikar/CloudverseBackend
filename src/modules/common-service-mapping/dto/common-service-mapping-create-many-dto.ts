import { ProductTypeEnum } from '@common/enums/product-type.enum'
import { ScopeFilterType } from '@common/types/scope-filter'
import { ManualCommonServiceAllocation } from '@common/enums/manual-common-service-allocation.enum'

type UpdateDataInput = {
  removedIds?: number[]
  addedIds?: number[]
}

type PrevDataInput = {
  type?: ProductTypeEnum
  id?: number
}

export class CommonServiceExtras {
  endDate?: Date
  startDate: Date
  allocationType: ManualCommonServiceAllocation
  monthlyAmount?: number
  plans?: {
    date: Date
    amount: number
  }[]
}

export class CommonServiceMappingCreateManyDto {
  commonServiceId: number
  commonServiceName: string
  type: ProductTypeEnum
  rules: ScopeFilterType[]
  resourceDataIds: number[]
  updateData?: UpdateDataInput
  prevData?: PrevDataInput
  accountIds?: number[]
  extras: CommonServiceExtras
  orgId?: number
}
