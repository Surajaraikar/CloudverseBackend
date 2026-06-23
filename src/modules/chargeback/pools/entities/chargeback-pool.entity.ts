import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'

import {
  ChargebackPoolCategory,
  ChargebackPoolType,
} from '../dto/chargeback-pool.dto'

@ObjectType()
export class ChargebackPoolEntity {
  @Field(() => String)
  id: string

  @Field(() => Int)
  orgId: number

  @Field(() => String)
  name: string

  @Field(() => ChargebackPoolType)
  type: ChargebackPoolType

  @Field(() => ChargebackPoolCategory)
  category: ChargebackPoolCategory

  @Field(() => GraphQLJSON)
  conditions: Record<string, unknown>

  @Field(() => Boolean)
  isActive: boolean

  @Field(() => Date)
  createdAt: Date

  @Field(() => Date)
  updatedAt: Date
}

@ObjectType()
export class ChargebackPoolListItemEntity extends ChargebackPoolEntity {
  @Field(() => Float)
  amount: number

  @Field(() => Float)
  percentageOfTotal: number

  @Field(() => Float)
  trendPercentage: number

  @Field(() => Int)
  items: number

  @Field(() => Date)
  lastUpdated: Date

  @Field(() => Boolean)
  allowAllocationActions: boolean
}

@ObjectType()
export class ChargebackPoolListEntity {
  @Field(() => [ChargebackPoolListItemEntity])
  nodes: ChargebackPoolListItemEntity[]

  @Field(() => Int)
  totalCount: number

  @Field(() => Float)
  totalCost: number
}

@ObjectType()
export class ChargebackPoolPreviewBreakdownEntity {
  @Field(() => String)
  name: string

  @Field(() => Float)
  estimatedCost: number

  @Field(() => Float)
  percentageOfPool: number
}

@ObjectType()
export class ChargebackPoolPreviewEntity {
  @Field(() => Float)
  totalCost: number

  @Field(() => Float)
  poolAmount: number

  @Field(() => Float)
  percentageOfTotal: number

  @Field(() => Float)
  trendPercentage: number

  @Field(() => Int)
  items: number

  @Field(() => [ChargebackPoolPreviewBreakdownEntity])
  breakdown: ChargebackPoolPreviewBreakdownEntity[]
}

@ObjectType()
export class ChargebackConditionFieldMetaEntity {
  @Field(() => String)
  field: string

  @Field(() => String)
  label: string

  @Field(() => [String])
  operators: string[]
}

@ObjectType()
export class ChargebackConditionValuesEntity {
  @Field(() => String)
  field: string

  @Field(() => [String])
  values: string[]
}
