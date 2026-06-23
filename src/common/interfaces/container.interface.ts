import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import {
  CloudProvider as PrismaCloudProvider,
  ResourceDataState as PrismaResourceDataState,
  ContainerType,
  Integration,
} from '@prisma/client'

export interface ContainerInterface {
  id?: number
  name?: string
  cloudId: string
  variant?: object
  isDeleted?: boolean
  regionId?: string
  zoneId?: string
  resourceCreatedTime?: Date
  resourceState?: ResourceDataState | PrismaResourceDataState
  accruedCost?: number | null
  type?: ContainerType
}

export interface ContainerCreateInterface extends ContainerInterface {
  provider?: CloudProvider | PrismaCloudProvider
  status?: string
  jobInfoId: number
}

export interface ContainerNodeInterface {
  id?: number
  cloudId: string
  name?: string
  containerId: number
  variant?: object
  isDeleted?: boolean
  accruedCost: number
}

export interface InstanceGroupArgs {
  project?: string
  zone?: string
  instanceGroup?: string
  jobInfoId: number
}

export interface K8sClusterInterface<T> {
  fetchAll(...args: any): Promise<T[]>

  syncData(integration: Integration): Promise<void>
}

export interface ContainerCreateManyInput {
  id?: number
  name?: string | null
  resourceDataId: number
  clusterIpv4Cidr?: string | null
  version?: string | null
  autoScaling: boolean
  autopilot: boolean
  variant?: object
  isDeleted: boolean
  createdBy?: number | null
  updatedBy?: number | null
  createdAt?: Date | string
  updatedAt?: Date | string
  type?: ContainerType
}
