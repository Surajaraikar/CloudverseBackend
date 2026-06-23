import { ArgsType, Field, Int } from '@nestjs/graphql'
import {
  SkuDatabaseEngine,
  SkuDeploymentOption,
  SkuVmRecommendationType,
  SkuTier,
  SkuTimeOption,
  SkuPaymentType,
  SkuOperatingSystem,
  SkuTenancy,
} from '../enums/sku-analysis.enums'

@ArgsType()
export class SkuAzureVmPlatformChangesDto {
  @Field(() => String, { nullable: false })
  vmName: string

  @Field(() => SkuVmRecommendationType, {
    nullable: true,
    defaultValue: SkuVmRecommendationType.Generic,
  })
  recommendationType?: SkuVmRecommendationType

  @Field(() => Int, { nullable: true, defaultValue: 10 })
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
export class SkuAwsEc2PlatformChangesDto {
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

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  maxInstances?: number

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}

@ArgsType()
export class SkuGcpComputePlatformChangesDto {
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

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  maxInstances?: number

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}

@ArgsType()
export class SkuAwsRdsPlatformChangesDto {
  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: true, defaultValue: 'USD' })
  currency?: string

  @Field(() => SkuDatabaseEngine, {
    nullable: true,
    defaultValue: SkuDatabaseEngine.POSTGRESQL,
  })
  databaseEngine?: SkuDatabaseEngine

  @Field(() => SkuDeploymentOption, {
    nullable: true,
    defaultValue: SkuDeploymentOption.SINGLE_AZ,
  })
  deploymentOption?: SkuDeploymentOption

  @Field(() => String, {
    nullable: true,
    defaultValue: SkuPaymentType.OnDemand,
  })
  paymentType?: string

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  maxInstances?: number

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}
