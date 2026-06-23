import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import {
  CloudProvider as PrismaCloudProvider,
  ResourceDataState as PrismaResourceDataState,
} from '@prisma/client'

export interface ResourceDataInterface {
  id?: number
  name?: string
  provider?: CloudProvider | PrismaCloudProvider
  cloudId: string
  status?: string
  variant?: object
  isDeleted?: boolean
  regionId?: string
  zoneId?: string
  resourceCreatedTime?: Date
  resourceState?: ResourceDataState | PrismaResourceDataState
}

export interface ResourceDataCreateInterface extends ResourceDataInterface {
  jobInfoId: number
  resourceGroupId?: number
}

export interface ResourceDataCustomInterface {
  cloudData: ResourceDataCreateInterface[]
  regions?: string[]
  syncStatus?: string
}

export interface ResourceDataDisplayInterface extends ResourceDataInterface {
  tags?: string[]

  // VM fields
  CPUPlatform?: string
  instanceType?: string
  memory?: string
  vCPUs?: number

  // Volume fields
  size?: number
  unit?: string
  diskType?: string

  // Elastic IP fields
  networkType?: string
  ip?: string
  netmask?: string
  gateway?: string

  // Network
  routingMode?: string
  MTU?: string
  networkTier?: string

  // Image fields
  os?: string
  diskSize?: string
  distribution?: string
  description?: string

  // EIP
  domain?: string
  allocationId?: string
  associationId?: string
  publicIpv4Pool?: string
  privateIpAddress?: string
  networkBorderGroup?: string
  networkInterfaceId?: string
}

export interface InstanceAttachDiskInterface {
  // Volume(disk) fields
  id?: number
  boot?: boolean
  kind?: string
  mode?: string
  type?: string
  index?: number
  deviceName?: string
  size?: number
  unit?: string
}

export interface InstanceAttachNetworkInterface {
  id?: number
  subnetId?: number // ID in db
  eIpId?: number // ID in db
  networkId?: string
  subnet?: string
  ipAddress?: string
}

export interface FirewallAttachRuleInterface {
  inboundRules?: IFirewallRule[]
  outboundRules?: IFirewallRule[]
}

export interface IFirewallRule {
  port?: number
  ipAddress?: string
  protocol?: string
}

export interface AttachHostPropertyInterface {
  instanceType?: string
  core?: number
  socket?: number
  totalVCpus?: number
}

export interface AttachPrivateIpAdressInterface {
  primary?: boolean
  publicIpAddress?: string
  privateIpAddress?: string
  publicDnsName?: string
  privateDnsName?: string
}

export interface AttachIpPermissionInterface
  extends AttachIpPermissionsEgressInterface {
  toPort?: string
  fromPort?: string
}

export interface AttachIpPermissionsEgressInterface {
  ipRanges?: string
  protocol?: string
}

export interface AttachSecurityGroupPermission {
  ipPermissions?: AttachIpPermissionInterface[]
  ipPermissionsEgress?: AttachIpPermissionsEgressInterface[]
}

export interface ILoadBalancerZone {
  zone?: string
  ipAddress?: string
}

export interface ICIRDAssociation {
  block?: string
  state?: string
}

export interface AttachSpotInstanceBlockDeviceInterface {
  deviceName?: string
  volumeType?: string
  volumeSize?: number
}
