import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export type CreditAllocationFilter = {
  perspectiveCategoryIds?: number[]
  perspectiveIds?: number[]
  ids?: number[]
  providerIds?: CloudProvider[]
}
