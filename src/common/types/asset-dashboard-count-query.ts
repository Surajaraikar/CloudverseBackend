import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export type AssetDashboardCountQuery = {
  provider: CloudProvider
  resourceState: ResourceDataState
  count: number | bigint
}
