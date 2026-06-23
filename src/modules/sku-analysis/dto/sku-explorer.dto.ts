import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { IsOptional, IsString, Length } from 'class-validator'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import {
  SkuPaymentType,
  SkuTimeOption,
  SkuTenancy,
  SkuTier,
  SkuOperatingSystem,
  SkuServiceType,
  SkuDatabaseEngine,
  SkuDeploymentOption,
} from '../enums/sku-analysis.enums'

@InputType()
export class RangeFilter {
  @IsOptional()
  @Field(() => Number, { nullable: true })
  minValue?: number

  @IsOptional()
  @Field(() => Number, { nullable: true })
  maxValue?: number
}

@InputType()
export class SkuExplorerFilter {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @Field(() => [String], { nullable: true })
  region?: string[]

  @IsOptional()
  @Field(() => SkuTenancy, { nullable: true, defaultValue: SkuTenancy.Shared })
  tenancy?: SkuTenancy // AWS

  @IsOptional()
  @Field(() => SkuTier, { nullable: true })
  tier?: SkuTier // AZURE

  @IsOptional()
  @Field(() => SkuPaymentType, { nullable: true })
  paymentType?: SkuPaymentType

  @IsOptional()
  @Field(() => SkuTimeOption, {
    nullable: true,
    defaultValue: SkuTimeOption.MONTH,
  })
  timeOption?: SkuTimeOption

  @IsOptional()
  @Field(() => SkuOperatingSystem, {
    nullable: true,
    defaultValue: SkuOperatingSystem.LINUX,
  })
  operatingSystem?: SkuOperatingSystem

  @IsOptional()
  @Field(() => RangeFilter, { nullable: true })
  vCPUs?: RangeFilter

  @IsOptional()
  @Field(() => RangeFilter, { nullable: true })
  memory?: RangeFilter

  @IsOptional()
  @Field(() => SkuDatabaseEngine, {
    nullable: true,
    defaultValue: SkuDatabaseEngine.POSTGRESQL,
  })
  databaseEngine?: SkuDatabaseEngine

  @IsOptional()
  @Field(() => SkuDeploymentOption, {
    nullable: true,
    defaultValue: SkuDeploymentOption.SINGLE_AZ,
  })
  deploymentOption?: SkuDeploymentOption
}

@InputType()
export class SkuExplorerOrderBy {
  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  resourceName?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  cloudId?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  vmName?: keyof typeof SortOrder // Azure

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  instanceType?: keyof typeof SortOrder // AWS, GCP

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  instanceFamily?: keyof typeof SortOrder // AWS, GCP

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  vCPUs?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  memory?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  regionName?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  cpuArchitecture?: keyof typeof SortOrder // AWS, GCP

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  instancePrice?: keyof typeof SortOrder // AWS, GCP

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  linuxPrice?: keyof typeof SortOrder // Azure

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  windowsPrice?: keyof typeof SortOrder // Azure
}

@ArgsType()
export class SkuExplorerDto {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @IsOptional()
  @Field(() => SkuServiceType, { nullable: true })
  serviceType?: SkuServiceType

  @IsOptional()
  @Field(() => SkuExplorerFilter, { nullable: true, defaultValue: {} })
  filter?: SkuExplorerFilter

  @IsOptional()
  @Field(() => SkuExplorerOrderBy, { nullable: true })
  orderBy?: SkuExplorerOrderBy

  @IsOptional()
  @Field(() => Int, { nullable: true })
  take?: number

  @IsOptional()
  @Field(() => Int, { nullable: true })
  skip?: number

  @IsOptional()
  @Field(() => Boolean, { nullable: true, defaultValue: false })
  isFetchAll?: boolean
}
