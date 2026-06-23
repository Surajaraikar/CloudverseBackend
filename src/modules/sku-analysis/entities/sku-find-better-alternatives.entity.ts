import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class SkuAzureVmFindBetterAlternatives {
  @Field(() => String)
  vmName: string

  @Field(() => String)
  region: string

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

  @Field(() => [SimilarVm])
  alternatives: SimilarVm[]
}

@ObjectType()
class SimilarVm {
  @Field(() => String)
  name: string

  @Field(() => Float, { nullable: true })
  perfScore: number

  @Field(() => Int)
  vCPUs: number

  @Field(() => Int)
  memoryInMB: number

  @Field(() => Float)
  linuxPrice: number

  @Field(() => Float)
  windowsPrice: number

  @Field(() => Float)
  priceDiffPercent: number
}

@ObjectType()
export class SkuAwsEc2FindBetterAlternatives {
  @Field(() => String)
  instanceType: string

  @Field(() => String)
  region: string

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

  @Field(() => [SimilarEc2Instance])
  alternatives: SimilarEc2Instance[]
}

@ObjectType()
class SimilarEc2Instance {
  @Field(() => String)
  instanceType: string

  @Field(() => Int)
  vCPUs: number

  @Field(() => Int)
  memoryInMB: number

  @Field(() => String, { nullable: true })
  gpuName?: string

  @Field(() => Float)
  instancePrice: number

  @Field(() => Float)
  priceDiffPercent: number
}

@ObjectType()
export class SkuGcpComputeFindBetterAlternatives {
  @Field(() => String)
  instanceType: string

  @Field(() => String)
  region: string

  @Field(() => String)
  currency: string

  @Field(() => String)
  operatingSystem: string

  @Field(() => String)
  paymentType: string

  @Field(() => [SimilarComputeInstance])
  alternatives: SimilarComputeInstance[]
}

@ObjectType()
class SimilarComputeInstance {
  @Field(() => String)
  instanceType: string

  @Field(() => Int)
  vCPUs: number

  @Field(() => Int)
  memoryInMB: number

  @Field(() => Float)
  computePrice: number

  @Field(() => Float)
  priceDiffPercent: number
}
