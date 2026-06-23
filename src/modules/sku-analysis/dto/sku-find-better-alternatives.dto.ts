import { ArgsType, Field, Int } from '@nestjs/graphql'
import {
  SkuOperatingSystem,
  SkuPaymentType,
  SkuTenancy,
  SkuTier,
  SkuTimeOption,
  SkuVmRecommendationType,
} from '../enums/sku-analysis.enums'

@ArgsType()
export class SkuAzureVmFindBetterAlternativesDto {
  @Field(() => String, { nullable: false })
  vmName: string

  @Field(() => SkuVmRecommendationType, {
    nullable: true,
    defaultValue: SkuVmRecommendationType.Generic,
  })
  recommendationType?: SkuVmRecommendationType

  @Field(() => Int, { nullable: true, defaultValue: 6 })
  numSimilarVms?: number

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: true, defaultValue: SkuTier.Standard })
  tier?: string

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption

  @Field(() => String, {
    nullable: true,
    defaultValue: SkuPaymentType.Payasyougo,
  })
  paymentType?: string

  @Field(() => String, { nullable: true, defaultValue: 'USD' })
  currency?: string

  @Field(() => SkuOperatingSystem, {
    nullable: true,
    defaultValue: SkuOperatingSystem.LINUX,
  })
  operatingSystem?: SkuOperatingSystem
}

@ArgsType()
export class SkuAwsEc2FindBetterAlternativesDto {
  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: true, defaultValue: 'USD' })
  currency?: string

  @Field(() => String, { nullable: true, defaultValue: SkuTenancy.Shared })
  tenancy?: string

  @Field(() => SkuOperatingSystem, {
    nullable: true,
    defaultValue: SkuOperatingSystem.LINUX,
  })
  operatingSystem?: SkuOperatingSystem

  @Field(() => String, {
    nullable: true,
    defaultValue: SkuPaymentType.OnDemand,
  })
  paymentType?: string

  @Field(() => Int, { nullable: true, defaultValue: 6 })
  maxInstances?: number

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}

@ArgsType()
export class SkuGcpComputeFindBetterAlternativesDto {
  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: true, defaultValue: 'USD' })
  currency?: string

  @Field(() => SkuOperatingSystem, {
    nullable: true,
    defaultValue: SkuOperatingSystem.LINUX,
  })
  operatingSystem?: SkuOperatingSystem

  @Field(() => String, {
    nullable: true,
    defaultValue: SkuPaymentType.OnDemand,
  })
  paymentType?: string

  @Field(() => Int, { nullable: true, defaultValue: 6 })
  maxInstances?: number

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}
