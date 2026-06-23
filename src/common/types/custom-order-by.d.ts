import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

export type CustomOrderByType = {
  name?: SortOrder | undefined
  provider?: SortOrder | undefined
  region?: SortOrder | undefined
  zone?: SortOrder | undefined
  resourceType?: SortOrder | undefined
  resourceState?: SortOrder | undefined
  createdAt: SortOrder | undefined
  resourceCreatedTime?: SortOrder | undefined
  accruedCost?: SortOrder | undefined
}
