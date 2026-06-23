import { ProductAssetType } from '../../../@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
import { Field, Int, ObjectType } from '@nestjs/graphql'
import { IsEnum } from 'class-validator'

@ObjectType()
export class MarkSharedResourceEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @IsEnum(ProductAssetType)
  @Field(() => ProductAssetType)
  assetType: ProductAssetType

  @Field(() => Int, { nullable: false })
  selectedValue: number

  @Field(() => Int, { nullable: false })
  availableValue: number

  @Field(() => Int, { nullable: false })
  alreadyAssignedValue: number
}
