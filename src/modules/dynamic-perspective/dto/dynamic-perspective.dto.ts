import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'
import { Field, Int, ObjectType, ArgsType, Float } from '@nestjs/graphql'
import { IsOptional, IsInt } from 'class-validator'
import { GraphQLJSON } from 'graphql-type-json'

@ObjectType()
export class NestedLevel {
  @Field(() => Int)
  level: number

  @Field(() => Int)
  count: number
}

@ObjectType()
export class Child {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => String)
  type: 'org' | 'entity'
}

@ObjectType()
export class PerspectiveInfo {
  @Field(() => Int)
  id: number

  @Field(() => Int)
  level: number

  @Field(() => String)
  name: string

  @Field(() => String, { nullable: true })
  path?: string

  @Field(() => String)
  type: 'org' | 'entity'

  @Field(() => [NestedLevel], { nullable: true })
  nestedLevels?: NestedLevel[]

  @Field(() => [Child], { nullable: true })
  children?: Child[]
}

@ObjectType()
export class CostHotspot {
  @Field(() => String)
  name: string

  @Field(() => Float)
  value: number
}

@ObjectType()
export class Rule {
  @Field(() => Int)
  order: number

  @Field(() => String)
  type: string

  @Field(() => String)
  operator: string

  @Field(() => GraphQLJSON)
  values: any
}

@ObjectType()
export class DynamicPerspectiveDetail {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => String, { nullable: true })
  path?: string

  @Field(() => String)
  type: 'org' | 'entity'

  @Field(() => Float, { nullable: true })
  budget?: number // sum all children budget

  @Field(() => Int)
  totalChildren: number

  @Field(() => Float)
  anomaly?: number // count children have anomaly

  @Field(() => Float, { nullable: true })
  forecast?: number // not implement yet

  @Field(() => Float, { nullable: true })
  forecastVariance?: number // not implement yet

  @Field(() => Float, { nullable: true })
  spendToDate?: number

  @Field(() => String, { nullable: true })
  currency?: string

  @Field(() => String, { nullable: true })
  status?: 'Active' | 'Inactive'

  @Field(() => [CostHotspot], { nullable: true })
  costHotspots?: CostHotspot[]

  @Field(() => [Rule], { nullable: true })
  rules?: Rule[]
}

@ArgsType()
export class PerspectiveInfoArgs {
  @Field(() => String, { nullable: true })
  @IsOptional()
  type: 'org' | 'entity'

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  perspectiveId?: number | null
}

@ArgsType()
export class PerspectiveCostTrendArgs {
  @Field(() => String, { nullable: true })
  @IsOptional()
  type: 'org' | 'entity'

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  perspectiveId?: number | null

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date

  @Field(() => CostGranularityEnum, { nullable: true })
  @IsOptional()
  granularity: CostGranularityEnum
}

@ObjectType()
export class PerspectiveCostTrend {
  @Field(() => String)
  type: 'Spend' | 'Forecast' | 'Usage'

  @Field(() => String)
  label: string

  @Field(() => Float)
  value: number

  @Field(() => String)
  unit: string
}
