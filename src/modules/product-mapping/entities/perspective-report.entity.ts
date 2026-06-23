import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { GraphQLJSON } from 'graphql-type-json'
import { Field, Int, ObjectType, Float } from '@nestjs/graphql'

export type AssetReport = {
  cloudId?: string
  index?: string
  name: string
  status: string
  region: string
  provider: string
  category: string
  costAllocation?: number
  cost: number
  prevCost?: number
  account: string
  createdAt: Date
}

@ObjectType()
export class PerspectiveReportEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => Float, { nullable: false })
  totalCost: number

  @Field(() => Int, { nullable: false })
  prevAssetsCount: number

  @Field(() => Float, { nullable: false })
  prevTotalCost: number

  @Field(() => CurrencyUnit, { nullable: true, defaultValue: CurrencyUnit.USD })
  currencyUnit?: CurrencyUnit

  @Field(() => String, { nullable: false })
  perspectiveType: string

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => [String], { nullable: false })
  businessOwners: string[]

  @Field(() => [String], { nullable: false })
  technicalOwners: string[]

  @Field(() => GraphQLJSON, { nullable: false })
  assets: AssetReport[]
}
