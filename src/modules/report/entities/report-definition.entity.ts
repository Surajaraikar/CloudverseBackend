import GraphQLJSON from 'graphql-type-json'
import { ValidateNested } from 'class-validator'
import { PartialType } from '@nestjs/mapped-types'
import { Field, Int, ObjectType } from '@nestjs/graphql'

import { ReportAggregatedBy, ReportType } from '@common/enums/report-type.enum'
import { CreatedByUser } from '@common/entities/created-by-user'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'
import {
  ReportDefinitionFilterType,
  ReportDefinitionConditionOperator,
} from './create-report-definition.inputs'
import { ReportInstanceEntity } from './report-instance.entity'
import { ReportDefinitionFrequencyInput } from './report-definition-frequency.inputs'

@ObjectType()
class ReportDefinitionScopeFilterEntity {
  @Field(() => ReportDefinitionFilterType, { nullable: false })
  type!: ReportDefinitionFilterType

  @Field(() => Int, { nullable: false })
  order!: number

  @Field(() => ReportDefinitionConditionOperator, { nullable: false })
  operator!: ReportDefinitionConditionOperator

  @Field(() => GraphQLJSON, { nullable: false })
  values!: any
}

@ObjectType()
export class ReportDefinitionEntity {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: false })
  name!: string

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => ReportCategoryType, { nullable: true })
  category?: ReportCategoryType

  // DisplayCategory is used for UI only
  @Field(() => String, { nullable: true })
  displayCategory?: string

  @Field(() => ReportGranularityType, { nullable: true })
  granularity?: ReportGranularityType

  @Field(() => ReportDefinitionFrequencyInput, { nullable: false })
  @ValidateNested()
  frequency: ReportDefinitionFrequencyInput

  @Field(() => Date, { nullable: true })
  expiryDate?: Date

  @Field(() => ReportType, { nullable: true })
  type?: ReportType

  @Field(() => Date, { nullable: true })
  createdAt?: Date

  @Field(() => Date, { nullable: true })
  updatedAt?: Date

  @Field(() => Boolean, { nullable: true })
  isDeleted?: boolean

  @Field(() => Int, { nullable: true })
  createdBy?: number

  @Field(() => CreatedByUser, { nullable: true })
  createdByUser?: CreatedByUser

  @Field(() => [ReportInstanceEntity], { nullable: true })
  reportInstances?: ReportInstanceEntity[]

  @Field(() => [ReportDefinitionScopeFilterEntity], { nullable: true })
  scope: ReportDefinitionScopeFilterEntity[]

  @Field(() => [String], { nullable: true })
  emails?: string[]

  @Field(() => ReportAggregatedBy, {
    nullable: true,
    description: 'Report Aggregated By',
  })
  aggregatedBy?: ReportAggregatedBy | string
}

@ObjectType()
export class DeleteReportDefinitionEntity extends PartialType(
  ReportDefinitionEntity,
) {}
