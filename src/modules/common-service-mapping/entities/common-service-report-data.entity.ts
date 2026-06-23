import { CurrencyUnit, PerspectiveType } from '@prisma/client'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@ObjectType()
export class CommonServiceAssetEntity {
  @Field(() => String, { nullable: false })
  name: string

  @Field(() => String, { nullable: false })
  account: string

  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: true })
  region?: string

  @Field(() => String, { nullable: false })
  category: string

  @Field(() => Float, { nullable: false })
  cost: number

  @Field(() => ResourceDataState, { nullable: false })
  status: ResourceDataState

  @Field(() => Date, { nullable: false })
  createdAt: Date
}

@ObjectType()
export class CommonServicePoolEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => [CommonServiceAssetEntity], { nullable: false })
  assets: CommonServiceAssetEntity[]
}

@ObjectType()
export class CommonServiceReportDataEntity {
  @Field(() => [CommonServicePoolEntity], { nullable: false })
  commonServicePools: CommonServicePoolEntity[]

  @Field(() => String, { nullable: false })
  currencyUnit: CurrencyUnit

  @Field(() => String, { nullable: false })
  perspectiveType: PerspectiveType

  @Field(() => Float, { nullable: false })
  totalCost: number

  @Field(() => Float, { nullable: false })
  prevTotalCost: number

  @Field(() => Int, { nullable: false })
  assetsCount: number

  @Field(() => Int, { nullable: false })
  prevAssetsCount: number
}
