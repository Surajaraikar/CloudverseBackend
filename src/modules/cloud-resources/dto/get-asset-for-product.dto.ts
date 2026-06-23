import {
  IsNumber,
  IsOptional,
  IsPositive,
  IsBoolean,
  ValidateNested,
} from 'class-validator'
import { Type } from 'class-transformer'
import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { FilterDto } from '@common/dtos/filter.dto'
import { FilterType } from '@common/types/filter'
import { CustomOrderByType } from '@common/types/custom-order-by'
import { CustomOrderByDto } from '@common/dtos/custom-order-by.dto'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { ScopeFilterType } from '@common/types/scope-filter'
import { PerspectiveType } from '@prisma/client'

@InputType()
export class PerspectiveInputType {
  @Field(() => Int, { nullable: true })
  @IsPositive()
  @IsOptional()
  id?: number

  @Field(() => PerspectiveType, {
    nullable: true,
    defaultValue: PerspectiveType.PRODUCT,
  })
  @IsOptional()
  type?: PerspectiveType = PerspectiveType.PRODUCT

  @Field(() => Boolean, {
    nullable: true,
    defaultValue: false,
    description:
      'If the value is true, then it will return only assets belong to perspective, otherwise it will return all assets',
  })
  @IsBoolean()
  @IsOptional()
  onlySelected?: boolean
}

@ArgsType()
export class GetAssetForProductDto {
  @Field(() => Int, { nullable: true })
  take?: number

  @Field(() => Int, { nullable: true })
  skip?: number

  @IsOptional()
  @ValidateNested()
  @Type(() => FilterDto)
  @Field(() => FilterDto, { nullable: true })
  filter?: FilterType

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ScopeFilterDto)
  @Field(() => [ScopeFilterDto], { nullable: true })
  scopeFilter?: ScopeFilterType[]

  @IsOptional()
  @ValidateNested()
  @Type(() => CustomOrderByDto)
  @Field(() => CustomOrderByDto, { nullable: true })
  customOrderBy?: CustomOrderByType

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  isFetchAll?: boolean

  @IsOptional()
  @IsNumber({}, { each: true })
  @Field(() => [Int], { nullable: true })
  excludeAssets?: number[]

  @Field(() => PerspectiveInputType, { nullable: true, defaultValue: {} })
  @IsOptional()
  perspective?: PerspectiveInputType

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate: Date
}
