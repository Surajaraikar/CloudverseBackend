import { AddCommonServiceType } from '@common/enums/add-common-service.enum'
import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
import { Field, InputType, Int, Float } from '@nestjs/graphql'
import { IsEnum, IsNumber } from 'class-validator'

@InputType()
export class CreateOrUpdateProductMappingDto {
  @IsNumber()
  @Field(() => Int, { nullable: false })
  resourceDataId: number

  @IsEnum(ProductAssetType)
  @Field(() => ProductAssetType)
  assetType: ProductAssetType

  @IsNumber()
  @Field(() => Float, { nullable: false })
  percentValue: number
}

@InputType()
export class UpdateProductMappingCommonServiceDto {
  @IsNumber()
  @Field(() => Int, { nullable: false })
  commonServiceId: number

  @IsEnum(AddCommonServiceType)
  @Field(() => AddCommonServiceType)
  type: AddCommonServiceType

  @IsNumber()
  @Field(() => Float, { nullable: false })
  percentValue: number
}
