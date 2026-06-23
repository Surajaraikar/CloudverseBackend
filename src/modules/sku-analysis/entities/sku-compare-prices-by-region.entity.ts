import { ObjectType, Field, Int, Float } from '@nestjs/graphql'

@ObjectType()
export class SkuAzureVmComparePricesByRegion {
  @Field(() => String)
  vmName: string

  @Field(() => String)
  currency: string

  @Field(() => String)
  tier: string

  @Field(() => String)
  paymentType: string

  @Field(() => Int)
  numberOfItems: number

  @Field(() => String)
  lastUpdateDate: string

  @Field(() => [VmPriceByRegion])
  prices: VmPriceByRegion[]
}

@ObjectType()
class VmPriceByRegion {
  @Field(() => String)
  regionId: string

  @Field(() => String)
  regionName: string

  @Field(() => Float)
  linuxPrice: number

  @Field(() => Float)
  windowsPrice: number
}

@ObjectType()
export class SkuAwsEc2ComparePricesByRegion {
  @Field(() => String)
  instanceType: string

  @Field(() => String)
  currency: string

  @Field(() => String)
  tenancy: string

  @Field(() => String)
  operatingSystem: string

  @Field(() => String)
  preInstalledSoftware: string

  @Field(() => Boolean)
  bringYourOwnLicense: boolean

  @Field(() => String)
  paymentType: string

  @Field(() => [Ec2PriceByRegion])
  prices: Ec2PriceByRegion[]
}

@ObjectType()
class Ec2PriceByRegion {
  @Field(() => String)
  regionId: string

  @Field(() => String)
  regionName: string

  @Field(() => Float)
  instancePrice: number
}

@ObjectType()
export class SkuGcpComputeComparePricesByRegion {
  @Field(() => String)
  instanceType: string

  @Field(() => String)
  currency: string

  @Field(() => String)
  paymentType: string

  @Field(() => [ComputePriceByRegion])
  prices: ComputePriceByRegion[]
}

@ObjectType()
class ComputePriceByRegion {
  @Field(() => String)
  regionId: string

  @Field(() => String)
  regionName: string

  @Field(() => Float)
  computePrice: number
}

@ObjectType()
export class SkuAwsRdsComparePricesByRegion {
  @Field(() => String)
  instanceType: string

  @Field(() => String)
  currency: string

  @Field(() => String)
  databaseEngine: string

  @Field(() => String)
  databaseEdition: string

  @Field(() => String)
  licenseModel: string

  @Field(() => String)
  deploymentOption: string

  @Field(() => String)
  paymentType: string

  @Field(() => [RdsPriceByRegion])
  prices: RdsPriceByRegion[]
}

@ObjectType()
class RdsPriceByRegion {
  @Field(() => String)
  regionId: string

  @Field(() => String)
  regionName: string

  @Field(() => Float)
  instancePrice: number
}
