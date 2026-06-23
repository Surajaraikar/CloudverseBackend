import { CloudProvider } from '@prisma/client'

export type ProductAvgAndStandardDeviationEntity = {
  productId?: number
  avgInUsd: number
  stddevInUsd: number
  provider?: CloudProvider
}
