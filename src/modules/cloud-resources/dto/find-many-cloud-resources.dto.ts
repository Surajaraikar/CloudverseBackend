import { FindManyResourceDataArgs } from '../../../@generated/prisma-nestjs-graphql/resource-data/find-many-resource-data.args'
import { IsEnum, IsNumber, IsOptional, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'
import { CostQueryInterface } from '../../../common/interfaces/cost-query.interface'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { TagType } from '../../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { FilterDto } from '../../../common/dtos/filter.dto'
import { FilterType } from '@common/types/filter'
import { CustomOrderByType } from '@common/types/custom-order-by'
import { CustomOrderByDto } from '../../../common/dtos/custom-order-by.dto'
import { ScopeFilterDto } from '../../../common/dtos/scope-filter.dto'
import { ScopeFilterType } from '../../../common/types/scope-filter'
import { CostQueryDto } from '@modules/cloud-resources/dto/cost-query.dto'
import { OrganizationTagConditionNameEnum } from '@common/enums/organization-tag-condition-name.enum'
import { PerspectiveInputType } from './get-asset-for-product.dto'

@ArgsType()
export class FindManyCloudResourcesDto extends FindManyResourceDataArgs {
  @Field(() => CostQueryDto, {
    nullable: true,
    description: 'Query for getting cost.',
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => CostQueryInterface)
  queryCost?: CostQueryInterface

  @IsOptional()
  @Field(() => TagType, { nullable: true })
  @IsEnum(TagType)
  tagType?: TagType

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

  @Field(() => OrganizationTagConditionNameEnum, {
    nullable: true,
  })
  @IsOptional()
  tagConditionName?: OrganizationTagConditionNameEnum

  @Field(() => PerspectiveInputType, { nullable: true, defaultValue: {} })
  @IsOptional()
  perspective?: PerspectiveInputType

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  isUnTaggedResource?: boolean
}
