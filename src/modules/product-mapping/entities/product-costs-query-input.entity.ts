import { DateRange } from '@common/entities/date-range.entity'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PerspectiveType, ReportGranularityType } from '@prisma/client'

type ProductCostInclude = {
  budget?: boolean
}

export type ProductCostQueryInput = {
  period: DateRange
  ids?: number[]
  hierarchyIds?: number[]
  groupBy?: CostGranularityEnum | ReportGranularityType
  limit?: number
  perspectiveType?: PerspectiveType
  hierarchyLevel?: number
  orderBy?: {
    key: string
    direction: SortOrder
  }
  include?: ProductCostInclude
}

export type PerspectiveBudgetQueryInput = Pick<
  ProductCostQueryInput,
  'period' | 'ids'
>
