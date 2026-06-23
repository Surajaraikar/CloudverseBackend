import { InputType, Int, Field, Float } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { ProductTypeEnum } from '@common/enums/product-type.enum'
import { ScopeFilterType } from '@common/types/scope-filter'
import {
  CreateOrUpdateProductMappingDto,
  UpdateProductMappingCommonServiceDto,
} from './create-or-update-product-mapping.dto'
import { CreateCommonServiceMappingDto } from './create-common-service-mapping.dto'
import { PerspectiveType } from '@prisma/client'

@InputType()
class UpdateDataInput {
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateOrUpdateProductMappingDto)
  @Field(() => [CreateOrUpdateProductMappingDto])
  removed?: CreateOrUpdateProductMappingDto[]

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateOrUpdateProductMappingDto)
  @Field(() => [CreateOrUpdateProductMappingDto])
  added?: CreateOrUpdateProductMappingDto[]
}

@InputType()
class UpdateCommonServiceInput {
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UpdateProductMappingCommonServiceDto)
  @Field(() => [UpdateProductMappingCommonServiceDto])
  removed?: UpdateProductMappingCommonServiceDto[]

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UpdateProductMappingCommonServiceDto)
  @Field(() => [UpdateProductMappingCommonServiceDto])
  added?: UpdateProductMappingCommonServiceDto[]
}

@InputType()
class ProductInfoInterfaceDto {
  @IsPositive()
  @Field(() => Int)
  id: number

  @IsEnum(ProductTypeEnum)
  @Field(() => ProductTypeEnum)
  type: ProductTypeEnum
}

@InputType()
export class SyncHistoricalCostProductDto {
  @Field(() => Int, { nullable: false, description: 'product view id' })
  @IsNotEmpty()
  @IsNumber()
  productId: number

  @Field(() => Int, { nullable: false })
  @IsNotEmpty()
  @IsNumber()
  orgId: number
}

@InputType()
export class CreateOrUpdateManyProductMappingInput {
  @Field(() => Int, { nullable: false, description: 'product view id' })
  @IsNotEmpty()
  @IsNumber()
  productId: number

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  newProductCost?: number

  @Field(() => String, {
    nullable: false,
    description: 'product view name',
  })
  @IsNotEmpty()
  @IsString()
  productName: string

  @Field(() => PerspectiveType, {
    nullable: true,
    defaultValue: PerspectiveType.PRODUCT,
  })
  perspectiveType?: PerspectiveType

  @IsNotEmpty()
  @Field(() => ProductTypeEnum)
  type: ProductTypeEnum

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateOrUpdateProductMappingDto)
  @Field(() => [CreateOrUpdateProductMappingDto])
  data?: CreateOrUpdateProductMappingDto[]

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateCommonServiceMappingDto)
  @Field(() => [CreateCommonServiceMappingDto])
  commonServices?: CreateCommonServiceMappingDto[]

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ScopeFilterDto)
  @Field(() => [ScopeFilterDto], { nullable: true })
  rules?: ScopeFilterType[]

  @IsOptional()
  @Field(() => [Number], { nullable: true })
  accountIds?: number[]

  @IsOptional()
  @Type(() => UpdateDataInput)
  @Field(() => UpdateDataInput)
  @ValidateNested()
  updateData?: UpdateDataInput

  @IsOptional()
  @Type(() => UpdateCommonServiceInput)
  @Field(() => UpdateCommonServiceInput)
  @ValidateNested()
  updateCommonServices?: UpdateCommonServiceInput

  @IsOptional()
  @Type(() => ProductInfoInterfaceDto)
  @Field(() => ProductInfoInterfaceDto)
  @ValidateNested()
  prevProd?: ProductInfoInterfaceDto
}
