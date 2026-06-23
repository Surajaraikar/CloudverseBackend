import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'
import { ChargebackAllocationMethod } from '../dto/chargeback-rule.dto'

@ObjectType()
export class ChargebackRuleTargetRecipientEntity {
  @Field(() => String)
  recipient: string

  @Field(() => Float, { nullable: true })
  weightPercentage?: number
}

@ObjectType()
export class ChargebackRuleEntity {
  @Field(() => String)
  id: string

  @Field(() => Int)
  orgId: number

  @Field(() => String)
  name: string

  @Field(() => String)
  sourcePoolId: string

  @Field(() => String)
  sourcePoolName: string

  @Field(() => String)
  sourcePoolCategory: string

  @Field(() => GraphQLJSON)
  conditions: Record<string, unknown>

  @Field(() => Int)
  priority: number

  @Field(() => Boolean)
  isActive: boolean

  @Field(() => ChargebackAllocationMethod)
  allocationMethod: ChargebackAllocationMethod

  @Field(() => [ChargebackRuleTargetRecipientEntity])
  targetRecipients: ChargebackRuleTargetRecipientEntity[]

  @Field(() => Date)
  createdAt: Date

  @Field(() => Date)
  updatedAt: Date
}

@ObjectType()
export class ChargebackRuleListItemEntity extends ChargebackRuleEntity {
  @Field(() => Float)
  poolAmount: number

  @Field(() => Float)
  coverageAmount: number

  @Field(() => Float)
  coveragePercent: number
}

@ObjectType()
export class ChargebackRuleListEntity {
  @Field(() => [ChargebackRuleListItemEntity])
  nodes: ChargebackRuleListItemEntity[]

  @Field(() => Int)
  totalCount: number
}

@ObjectType()
export class ChargebackRulePreviewEntity {
  @Field(() => String)
  sourcePoolId: string

  @Field(() => String)
  sourcePoolName: string

  @Field(() => Float)
  poolAmount: number

  @Field(() => Float)
  coverageAmount: number

  @Field(() => Float)
  coveragePercent: number

  @Field(() => Int)
  matchedItems: number
}

@ObjectType()
export class ChargebackCoverageStatusItemEntity {
  @Field(() => String)
  key: string

  @Field(() => String)
  label: string

  @Field(() => Float)
  totalAmount: number

  @Field(() => Float)
  coveredAmount: number

  @Field(() => Float)
  coveragePercent: number
}

@ObjectType()
export class ChargebackCoverageStatusEntity {
  @Field(() => [ChargebackCoverageStatusItemEntity])
  items: ChargebackCoverageStatusItemEntity[]
}
