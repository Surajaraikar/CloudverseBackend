import { ResourceDataState, CloudProvider } from '@prisma/client'
import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
import { GraphQLJSON } from 'graphql-type-json'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CustomProductMappingEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: true })
  name: number

  @Field(() => GraphQLJSON, { nullable: true })
  region: any

  @Field(() => String, { nullable: true })
  regionId: string | null

  @Field(() => String, { nullable: true })
  zoneId: string | null

  @Field(() => Float, { nullable: true })
  percentValue: number

  @Field(() => ProductAssetType, { nullable: true })
  assetType: ProductAssetType

  @Field(() => String, { nullable: false })
  resourceState: ResourceDataState

  @Field(() => String, { nullable: true })
  provider?: CloudProvider

  @Field(() => String, { nullable: true })
  account?: string

  @Field(() => GraphQLJSON, { nullable: false })
  resourceType: any

  @Field(() => Float, {
    nullable: true,
    description: 'Total MTD cost of the resource',
  })
  accruedCost: number

  @Field(() => Date, { nullable: true })
  createdAt?: Date

  // hidden fields
  cid?: string
  date?: Date
  startDate?: Date
}
