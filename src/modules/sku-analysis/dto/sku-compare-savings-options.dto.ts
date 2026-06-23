import { ArgsType, Field } from '@nestjs/graphql'
import {
  SkuDatabaseEngine,
  SkuDeploymentOption,
  SkuOperatingSystem,
  SkuPaymentType,
  SkuTenancy,
  SkuTier,
  SkuTimeOption,
} from '../enums/sku-analysis.enums'

@ArgsType()
export class SkuAzureVmCompareSavingsOptionsDto {
  @Field(() => String, { nullable: false })
  vmName: string

  @Field(() => String, { nullable: false })
  regionId: string

  @Field(() => String, { nullable: true, defaultValue: SkuTier.Standard })
  tier?: string

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption

  @Field(() => String, { nullable: true, defaultValue: 'USD' })
  currency?: string
}

@ArgsType()
export class SkuAwsEc2CompareSavingsOptionsDto {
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

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}

@ArgsType()
export class SkuGcpComputeCompareSavingsOptionsDto {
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

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}

@ArgsType()
export class SkuAwsRdsCompareSavingsOptionsDto {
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

  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption
}
