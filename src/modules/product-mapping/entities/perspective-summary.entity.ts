import { PerspectiveType } from '@prisma/client'
import { TopProductSpendAndSaving } from './top-product-spend-and-saving.entity'

type PerspectiveDetail = {
  total: number
  details: TopProductSpendAndSaving[]
}

type PerspectiveSummaryBase = Record<PerspectiveType, PerspectiveDetail>

export type PerspectiveSummary =
  | PerspectiveSummaryBase
  | {
      [key: string]: PerspectiveDetail
    }
