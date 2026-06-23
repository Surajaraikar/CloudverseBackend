import { Field, Float, Int, ObjectType, registerEnumType, InputType } from '@nestjs/graphql'

export enum TagManagementInventoryView {
  UNTAGGED = 'UNTAGGED',
  VIOLATIONS = 'VIOLATIONS',
  FULL = 'FULL',
}

registerEnumType(TagManagementInventoryView, { name: 'TagManagementInventoryView' })

@ObjectType()
export class TagManagementMetricEntity {
  @Field(() => String)
  label: string

  @Field(() => Float)
  value: number
}

@ObjectType()
export class TagManagementDimensionCoverageEntity {
  @Field(() => String)
  key: string

  @Field(() => Int)
  present: number

  @Field(() => Int)
  total: number

  @Field(() => Float)
  coveragePct: number
}

@ObjectType()
export class TagManagementIssueEntity {
  @Field(() => String)
  issue: string

  @Field(() => Int)
  resources: number

  @Field(() => String)
  severity: string

  @Field(() => String)
  action: string
}

@ObjectType()
export class TagManagementInsightEntity {
  @Field(() => String)
  label: string

  @Field(() => Int)
  count: number
}

@ObjectType()
export class TagManagementOverviewEntity {
  @Field(() => [TagManagementMetricEntity])
  metrics: TagManagementMetricEntity[]

  @Field(() => [TagManagementDimensionCoverageEntity])
  dimensionCoverage: TagManagementDimensionCoverageEntity[]

  @Field(() => [TagManagementIssueEntity])
  priorityIssues: TagManagementIssueEntity[]

  @Field(() => [TagManagementInsightEntity])
  topMissingRequiredTags: TagManagementInsightEntity[]

  @Field(() => [TagManagementInsightEntity])
  topPolicyViolations: TagManagementInsightEntity[]

  @Field(() => [TagManagementInsightEntity])
  accountsWithMostTagIssues: TagManagementInsightEntity[]
}

@ObjectType()
export class TagManagementCanonicalTagEntity {
  @Field(() => String)
  canonicalTag: string

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => Boolean)
  required: boolean

  @Field(() => [String])
  allowedValues: string[]

  @Field(() => String, { nullable: true })
  owner?: string

  @Field(() => String)
  status: string
}

@ObjectType()
export class TagManagementPolicyRuleEntity {
  @Field(() => String)
  tag: string

  @Field(() => Boolean)
  required: boolean

  @Field(() => [String])
  allowedValues: string[]

  @Field(() => String)
  enforcement: string
}

@ObjectType()
export class TagManagementEnforcementEntity {
  @Field(() => String)
  violationType: string

  @Field(() => String)
  ciAction: string
}

@ObjectType()
export class TagManagementPolicySummaryEntity {
  @Field(() => String, { nullable: true })
  activePolicyName?: string | null

  @Field(() => String)
  version: string

  @Field(() => String)
  status: string

  @Field(() => String, { nullable: true })
  lastUpdated?: string | null

  @Field(() => [TagManagementPolicyRuleEntity])
  requiredTags: TagManagementPolicyRuleEntity[]

  @Field(() => [TagManagementEnforcementEntity])
  enforcementMatrix: TagManagementEnforcementEntity[]
}

@ObjectType()
export class TagManagementInventoryRowEntity {
  @Field(() => String)
  resourceId: string

  @Field(() => String, { nullable: true })
  provider?: string | null

  @Field(() => String, { nullable: true })
  account?: string | null

  @Field(() => String, { nullable: true })
  region?: string | null

  @Field(() => String, { nullable: true })
  service?: string | null

  @Field(() => Int)
  tagCount: number

  @Field(() => String)
  compliance: string

  @Field(() => String, { nullable: true })
  lastSeen?: string | null

  @Field(() => [String])
  missingTags: string[]

  @Field(() => [String])
  suggestedTags: string[]

  @Field(() => String, { nullable: true })
  violationType?: string | null

  @Field(() => String, { nullable: true })
  currentValue?: string | null

  @Field(() => String, { nullable: true })
  expectedValue?: string | null

  @Field(() => String, { nullable: true })
  severity?: string | null
}
