import { Field, InputType, Int, registerEnumType } from '@nestjs/graphql'
import { IsEnum, IsOptional } from 'class-validator'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PaginationConstant } from '@common/constants/pagination.constant'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export enum AssetListAnalyticOrderFieldEnum {
  id = 'id',
  name = 'name',
  subCategory = 'subCategory',
  previousCost = 'previousCost',
  currentCost = 'currentCost',
  differentCost = 'differentCost',
}

registerEnumType(AssetListAnalyticOrderFieldEnum, {
  name: 'AssetListAnalyticOrderFieldEnum',
})

@InputType()
class AssetListAnalyticOrderBy {
  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  subCategory?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  previousCost?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  currentCost?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  differentCost?: SortOrder
}

@InputType()
class AssetListAnalyticFilter {
  @Field(() => AssetListAnalyticOrderFieldEnum)
  field: AssetListAnalyticOrderFieldEnum

  @Field(() => [String])
  value: string[]
}

@InputType()
export class AnalyticAssetListByAccountInput {
  @IsOptional()
  @Field(() => Int, { nullable: true })
  integrationId?: number

  @IsOptional()
  @Field(() => [Int], { nullable: true })
  integrationIds?: number[]

  @IsOptional()
  @Field(() => Date, { nullable: true })
  fromDate: Date

  @IsOptional()
  @Field(() => Date, { nullable: true })
  toDate: Date

  @Field(() => AssetListAnalyticOrderBy, {
    defaultValue: {
      currentCost: SortOrder.desc,
    },
  })
  orderBy: AssetListAnalyticOrderBy

  @Field(() => AssetListAnalyticFilter, { nullable: true })
  filter?: AssetListAnalyticFilter

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @Field(() => Boolean, { nullable: true, defaultValue: false })
  isFetchAll?: boolean

  @Field(() => String)
  category: string

  @Field(() => String, { nullable: true })
  searchName: string

  @IsOptional()
  @Field(() => Int, { nullable: true })
  perspectiveId?: number

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  getListAssetsGroupByProvider?: boolean

  @IsOptional()
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @IsOptional()
  @Field(() => String, { nullable: true })
  definition?: string

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  isCommonService?: boolean
}
