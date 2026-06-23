import { IntegrationStatus } from '@prisma/client'
import { ResourceTypeEnum } from '../enums/resource-types.enum'
import { CloudProvider } from '../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export type FilterType = {
  search?: string | undefined
  resourceName?: string | undefined
  provider?: CloudProvider[] | undefined
  region?: string[] | undefined
  zone?: string[] | undefined
  resourceType?: ResourceTypeEnum[] | string[] | undefined
  department?: number[] | undefined
  resourceState?: ResourceDataState[] | string[] | undefined
  tag?: number[] | undefined
  integrationId?: number[] | undefined
  integrationStatus?: IntegrationStatus[] | string[] | undefined
  createdDateRange?: Date[] | undefined
  createdAt?: Date | undefined
  // TODO: Refactor this
  // ? For Cluster's node
  instanceType?: string[]
  resourceGroup?: string[]
}
