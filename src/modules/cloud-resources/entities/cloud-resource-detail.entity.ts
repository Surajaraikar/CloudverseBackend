import { GraphQLJSONObject } from 'graphql-type-json'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import {
  AttachIpPermissionInterface,
  AttachIpPermissionsEgressInterface,
} from '@common/interfaces/resource-data.interface'
import { ResourceType } from '@modules/resource-type/entities/resource-type.entity'

@ObjectType()
class BaseCloudResourceDetailEntity {
  /**
   *  Mutual fields
   */

  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: false, description: 'ID on cloud' })
  cloudId: string

  @Field(() => CloudProvider, { nullable: true })
  provider: CloudProvider

  @Field(() => ResourceTypeEnum, { nullable: true })
  resourceType: ResourceTypeEnum

  @Field(() => ResourceCategoryEnum, { nullable: true })
  resourceCategory: ResourceCategoryEnum

  @Field(() => String, {
    nullable: true,
    description: 'Name of asset on cloud',
  })
  name: string

  @Field(() => String, {
    nullable: true,
    description: 'Status of resource on cloud',
  })
  resourceState?: string

  @Field(() => String, { nullable: true })
  regionId?: string

  @Field(() => String, { nullable: true })
  regionName?: string

  @Field(() => String, { nullable: true })
  zoneId?: string

  @Field(() => [String], { nullable: true })
  tags?: [string]

  @Field(() => String, { nullable: true })
  createdBy?: string

  @Field(() => String, { nullable: true })
  updatedBy?: string

  @Field(() => Date, { nullable: true, description: 'Creation time on cloud' })
  createdAt?: Date

  @Field(() => Date, { nullable: true, description: 'Update time on cloud' })
  updatedAt?: Date
}

@ObjectType()
export class DiskDetailEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => Boolean, {
    nullable: true,
  })
  boot?: boolean

  @Field(() => String, {
    nullable: true,
  })
  kind: string

  @Field(() => String, {
    nullable: true,
  })
  mode: string

  @Field(() => String, {
    nullable: true,
  })
  type: string

  @Field(() => String, {
    nullable: true,
  })
  index: string

  @Field(() => String, {
    nullable: true,
  })
  deviceName: string

  @Field(() => Float, { nullable: true, description: 'Size of disk.' })
  size: number

  @Field(() => String, {
    nullable: true,
  })
  unit: string
}

@ObjectType()
export class ElasticIpDetailEntity extends BaseCloudResourceDetailEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  ip?: string

  @Field(() => String, {
    nullable: true,
    description: 'Network type. Values depend on providers',
  })
  networkType?: string

  @Field(() => String, {
    nullable: true,
  })
  netmask?: string

  @Field(() => String, {
    nullable: true,
  })
  gateway?: string
}

@ObjectType()
export class CeImageDetailEntity extends BaseCloudResourceDetailEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  os?: string

  @Field(() => String, { nullable: true })
  distribution?: string

  @Field(() => String, { nullable: true })
  diskSize?: string

  @Field(() => String, { nullable: true })
  description?: string
}

@ObjectType()
export class SubnetDetailEntity extends BaseCloudResourceDetailEntity {}

@ObjectType()
export class AssetDetailEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: false, description: 'ID on cloud' })
  cloudId: string

  @Field(() => CloudProvider, { nullable: true })
  provider: CloudProvider

  @Field(() => ResourceTypeEnum, { nullable: true })
  resourceType: ResourceTypeEnum | ResourceType

  @Field(() => ResourceCategoryEnum, { nullable: true })
  resourceCategory: ResourceCategoryEnum

  @Field(() => String, {
    nullable: true,
    description: 'Name of asset on cloud',
  })
  name: string

  @Field(() => String, {
    nullable: true,
    description: 'Status of asset on cloud',
  })
  resourceState?: string

  @Field(() => [String], {
    nullable: true,
    description: 'Tags of asset on cloud',
  })
  tags?: string[]

  //TODO: Create Entity
  @Field(() => [GraphQLJSONObject], {
    nullable: true,
  })
  details: AssetDetailInterface[]

  @Field(() => [String], {
    nullable: true,
  })
  utilizationChart?: string[]
}

@ObjectType()
export class CloudResourceDetailEntity extends BaseCloudResourceDetailEntity {
  /**
   *  Ce Instance fields. All optional.
   */

  @Field(() => String, {
    nullable: true,
    description: '[CE Field] Cpu Platform',
  })
  CPUPlatform?: string

  @Field(() => String, {
    nullable: true,
    description: '[CE Field]',
  })
  instanceType?: string

  @Field(() => String, {
    nullable: true,
    description: '[CE Field]',
  })
  memory?: string

  @Field(() => Int, {
    nullable: true,
    description: '[CE Field]',
  })
  vCPUs?: number

  @Field(() => String, {
    nullable: true,
    description: '[CE Field]',
  })
  os?: string

  @Field(() => String, {
    nullable: true,
    description: '[CE Field]',
  })
  GPU?: string

  /**
   *  Ce Volume fields. All optional.
   */
  @Field(() => Float, { nullable: true, description: 'Size of disk.' })
  size?: number

  @Field(() => String, {
    nullable: true,
    description: 'Unit to measure the size.',
  })
  unit?: string

  @Field(() => String, {
    nullable: true,
    description: 'Disk type. Values depend on providers',
  })
  diskType?: string

  @Field(() => String, {
    nullable: true,
  })
  volumeId?: string

  @Field(() => Boolean, {
    nullable: true,
  })
  bootable?: boolean

  /**
   *  Ce IP Address fields. All optional.
   */

  @Field(() => String, { nullable: true })
  ip?: string

  @Field(() => String, { nullable: true })
  networkTier?: string

  @Field(() => String, { nullable: true })
  domain?: string

  @Field(() => String, { nullable: true })
  allocationId?: string

  @Field(() => String, { nullable: true })
  associationId?: string

  @Field(() => String, { nullable: true })
  publicIpv4Pool?: string

  @Field(() => String, { nullable: true })
  publicIp?: string

  @Field(() => String, { nullable: true })
  privateIpAddress?: string

  @Field(() => String, { nullable: true })
  networkBorderGroup?: string

  @Field(() => String, { nullable: true })
  networkInterfaceId?: string

  @Field(() => String, { nullable: true })
  networkType?: string

  /**
   * CE VPC fields
   * networkTier field is on IP Address fields
   */
  @Field(() => String, { nullable: true })
  netmask?: string

  @Field(() => String, { nullable: true })
  eIpDomain?: string

  @Field(() => String, { nullable: true })
  allocatedId?: string

  /**
   * CE VPC fields
   * networkTier field is on IP Address fields
   */
  @Field(() => String, { nullable: true })
  routingMode?: string

  @Field(() => String, { nullable: true })
  MTU?: string
}

@ObjectType()
export class AttachNetworkInterfaceEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => Int, { nullable: true, description: 'ID EIP in database' })
  eIpId?: number

  @Field(() => Int, { nullable: true, description: 'ID subnet in database' })
  subnetId?: number

  @Field(() => String, { nullable: true })
  networkId?: string

  @Field(() => String, { nullable: true })
  subnet?: string

  @Field(() => String, { nullable: true })
  ipAddress?: string
}

@ObjectType()
export class AttachHostPropertyEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  instanceType?: string

  @Field(() => Number, { nullable: true })
  core?: number

  @Field(() => Number, { nullable: true })
  socket?: number

  @Field(() => Number, { nullable: true })
  totalVCpus?: number
}

@ObjectType()
export class AttachNetworkInterfacePrivateIpAddressEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => Boolean, { nullable: true })
  primary?: boolean

  @Field(() => String, { nullable: true })
  publicIpAddress?: string

  @Field(() => String, { nullable: true })
  privateIpAddress?: string

  @Field(() => String, { nullable: true })
  publicDnsName?: string

  @Field(() => String, { nullable: true })
  privateDnsName?: string
}
@ObjectType()
class AttachIpPermissionsEgressEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  ipRanges?: string

  @Field(() => String, { nullable: true })
  protocol?: string
}

@ObjectType()
class AttachIpPermissionEntity extends AttachIpPermissionsEgressEntity {
  @Field(() => String, { nullable: true })
  toPort?: string

  @Field(() => String, { nullable: true })
  fromPort?: string
}

@ObjectType()
export class AttachSecurityGroupPermissionsEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => [AttachIpPermissionEntity], { nullable: true })
  ipPermissions?: AttachIpPermissionInterface[]

  @Field(() => [AttachIpPermissionsEgressEntity], { nullable: true })
  ipPermissionsEgress?: AttachIpPermissionsEgressInterface[]
}

@ObjectType()
export class AttachedFirewallEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => [AttachedRuleFirewallEntity], { nullable: true })
  inboundRules?: AttachedRuleFirewallEntity[]

  @Field(() => [AttachedRuleFirewallEntity], { nullable: true })
  outboundRules?: AttachedRuleFirewallEntity[]
}

@ObjectType()
export class AttachedRuleFirewallEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => Number, { nullable: true })
  port?: number

  @Field(() => String, { nullable: true })
  ipAddress?: string

  @Field(() => String, { nullable: true })
  protocol?: string
}

@ObjectType()
export class AttachedLoadBalancerEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  zone?: string

  @Field(() => String, { nullable: true })
  ipAddress?: string
}

@ObjectType()
export class AttachedVPCEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  block?: string

  @Field(() => String, { nullable: true })
  state?: string
}

@ObjectType()
export class AttachedSpotInstanceBlockDeviceEntity {
  @Field(() => Int, { nullable: true, description: 'ID in database' })
  id?: number

  @Field(() => String, { nullable: true })
  deviceName?: string

  @Field(() => String, { nullable: true })
  volumeType?: string

  @Field(() => Number, { nullable: true })
  volumeSize?: number
}
