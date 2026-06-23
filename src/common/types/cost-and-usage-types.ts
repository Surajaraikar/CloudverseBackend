import { Prisma } from '@prisma/client'

export type CostAndUsageWhereInput =
  | Prisma.AwsCostAndUsageWhereInput
  | Prisma.OracleCostAndUsageWhereInput
  | Prisma.DatabricksCostAndUsageWhereInput
