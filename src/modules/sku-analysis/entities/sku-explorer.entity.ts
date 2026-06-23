import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { createUnionType, Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class GcpComputePricingEntity {
  @Field(() => String, { nullable: false })
  id: string

  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: true })
  serviceType?: string

  @Field(() => String, { nullable: false })
  cloudId: string

  @Field(() => String, { nullable: false })
  resourceName: string

  @Field(() => String, { nullable: false })
  integrationId: string

  @Field(() => String, { nullable: false })
  integrationName: string

  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => String, { nullable: false })
  instanceFamily: string

  @Field(() => Int, { nullable: false })
  vCPUs: number

  @Field(() => Float, { nullable: false })
  memory: number

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: false })
  regionName: string

  @Field(() => String, { nullable: false })
  cpuArchitecture: string

  @Field(() => Float, { nullable: false })
  instancePrice: number

  @Field(() => Float, { nullable: false })
  bestOnDemandHourPrice: number

  @Field(() => String, { nullable: false })
  bestPriceRegion: string

  @Field(() => Float, { nullable: false })
  bestPriceDiff: number
}

@ObjectType()
export class AzureVmPricingEntity {
  @Field(() => String, { nullable: false })
  id: string

  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: true })
  serviceType?: string

  @Field(() => String, { nullable: false })
  cloudId: string

  @Field(() => String, { nullable: false })
  resourceName: string

  @Field(() => String, { nullable: false })
  integrationId: string

  @Field(() => String, { nullable: false })
  integrationName: string

  @Field(() => String, { nullable: false })
  vmName: string

  @Field(() => Int, { nullable: false })
  vCPUs: number

  @Field(() => Float, { nullable: false })
  memory: number

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: false })
  regionName: string

  @Field(() => Float, { nullable: false })
  linuxPrice: number

  @Field(() => Float, { nullable: false })
  windowsPrice: number

  @Field(() => String, { nullable: false })
  bestPriceRegion: string
}

@ObjectType()
export class AwsEc2PricingEntity {
  @Field(() => String, { nullable: false })
  id: string

  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: true })
  serviceType?: string

  @Field(() => String, { nullable: false })
  cloudId: string

  @Field(() => String, { nullable: false })
  resourceName: string

  @Field(() => String, { nullable: false })
  integrationId: string

  @Field(() => String, { nullable: false })
  integrationName: string

  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => String, { nullable: false })
  instanceFamily: string

  @Field(() => Int, { nullable: false })
  vCPUs: number

  @Field(() => Float, { nullable: false })
  memory: number

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: false })
  regionName: string

  @Field(() => String, { nullable: false })
  cpuArchitecture: string

  @Field(() => Boolean, { nullable: false })
  hasGPU: boolean

  @Field(() => Float, { nullable: false })
  instancePrice: number

  @Field(() => Float, { nullable: false })
  bestOnDemandHourPrice: number

  @Field(() => String, { nullable: false })
  bestPriceRegion: string

  @Field(() => Float, { nullable: false })
  bestPriceDiff: number
}

@ObjectType()
export class AwsRdsPricingEntity {
  @Field(() => String, { nullable: false })
  id: string

  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: true })
  serviceType?: string

  @Field(() => String, { nullable: false })
  cloudId: string

  @Field(() => String, { nullable: false })
  resourceName: string

  @Field(() => String, { nullable: false })
  integrationId: string

  @Field(() => String, { nullable: false })
  integrationName: string

  @Field(() => String, { nullable: false })
  instanceFamily: string

  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => Int, { nullable: false })
  vCPUs: number

  @Field(() => Float, { nullable: false })
  memory: number

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: false })
  regionName: string

  @Field(() => String, { nullable: false })
  cpuArchitecture: string

  @Field(() => String, { nullable: true })
  databaseEngine?: string

  @Field(() => String, { nullable: true })
  licenseModel?: string

  @Field(() => Float, { nullable: false })
  instancePrice: number

  @Field(() => Float, { nullable: false })
  bestOnDemandHourPrice: number

  @Field(() => String, { nullable: false })
  bestPriceRegion: string

  @Field(() => Float, { nullable: false })
  bestPriceDiff: number
}

export const SkuExplorerEntityUnion = createUnionType({
  name: 'SkuExplorerEntityUnion',
  types: () =>
    [
      AwsEc2PricingEntity,
      AzureVmPricingEntity,
      GcpComputePricingEntity,
      AwsRdsPricingEntity,
    ] as any,
  resolveType(value) {
    if (value.provider === CloudProvider.AWS && value.serviceType === 'EC2')
      return AwsEc2PricingEntity
    if (value.provider === CloudProvider.AWS && value.serviceType === 'RDS')
      return AwsRdsPricingEntity
    if (value.provider === CloudProvider.AZURE && value.serviceType === 'VM')
      return AzureVmPricingEntity
    if (value.provider === CloudProvider.GCP && value.serviceType === 'COMPUTE')
      return GcpComputePricingEntity
    return null
  },
})

@ObjectType()
export class SkuExplorer extends PaginatedAbstraction(SkuExplorerEntityUnion) {}
