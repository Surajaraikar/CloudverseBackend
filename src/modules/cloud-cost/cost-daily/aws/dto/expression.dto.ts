import {
  CostCategoryValues,
  DimensionValues,
  Expression,
  TagValues,
} from '@aws-sdk/client-cost-explorer'
import { Type } from 'class-transformer'
import { IsOptional, ValidateNested } from 'class-validator'
import { CostCategoryValuesDto } from './cost-category-values.dto'
import { DimensionValuesDto } from './dimension-values.dto'
import { TagValuesDto } from './tag-values.dto'

export class ExpressionDto {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ExpressionDto)
  Or?: Expression[]

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ExpressionDto)
  And?: Expression[]

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ExpressionDto)
  Not?: Expression

  @IsOptional()
  @ValidateNested()
  @Type(() => DimensionValuesDto)
  Dimensions?: DimensionValues

  @IsOptional()
  @ValidateNested()
  @Type(() => TagValuesDto)
  Tags?: TagValues

  @IsOptional()
  @ValidateNested()
  @Type(() => CostCategoryValuesDto)
  CostCategories?: CostCategoryValues
}
