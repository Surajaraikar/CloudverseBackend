import { Field } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { ResourceData } from '../resource-data/resource-data.model'
import { ProductAssetType } from '../prisma/product-asset-type.enum'

@ObjectType()
export class ProductMapping {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => Int, { nullable: false })
  resourceDataId!: number

  @Field(() => Int, { nullable: false })
  orgId!: number

  @Field(() => ResourceData, { nullable: false })
  resourceData?: ResourceData

  @Field(() => Int, { nullable: false })
  productId!: number

  @Field(() => String, { nullable: false })
  productName!: string

  @Field(() => ProductAssetType, { nullable: false })
  assetType!: keyof typeof ProductAssetType

  @Field(() => Int, { nullable: false })
  percentValue!: number

  @Field(() => Int, { nullable: true })
  createdBy!: number | null

  @Field(() => Int, { nullable: true })
  updatedBy!: number | null

  @Field(() => Date, { nullable: false })
  createdAt!: Date

  @Field(() => Date, { nullable: false })
  updatedAt!: Date

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted!: boolean
}
