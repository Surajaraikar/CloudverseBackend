import {
  IsDate,
  IsEnum,
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator'
import {
  ReportDefinitionFilterType,
  ReportDefinitionConditionOperator,
} from '@prisma/client'
import GraphQLJSON from 'graphql-type-json'
import { Field, InputType, Int, registerEnumType } from '@nestjs/graphql'

import { ReportAggregatedBy, ReportType } from '@common/enums/report-type.enum'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'
import { ReportDefinitionFrequencyInput } from './report-definition-frequency.inputs'

// Enums
registerEnumType(ReportDefinitionFilterType, {
  name: 'ReportDefinitionFilterType',
})

registerEnumType(ReportDefinitionConditionOperator, {
  name: 'ReportDefinitionConditionOperator',
})

export { ReportDefinitionFilterType, ReportDefinitionConditionOperator }

@InputType()
export class ReportDefinitionScopeFilterInput {
  @Field(() => ReportDefinitionFilterType, { nullable: false })
  @IsEnum(ReportDefinitionFilterType)
  type!: ReportDefinitionFilterType

  @Field(() => Int, { nullable: false })
  @IsNumber()
  order!: number

  @Field(() => ReportDefinitionConditionOperator, { nullable: false })
  @IsEnum(ReportDefinitionConditionOperator)
  operator!: ReportDefinitionConditionOperator

  @Field(() => GraphQLJSON, { nullable: false })
  values!: any
}

@InputType()
export class ReportDefinitionScopeInput {
  @Field(() => [ReportDefinitionScopeFilterInput], { nullable: false })
  @ValidateNested()
  filters!: ReportDefinitionScopeFilterInput[]
}

@InputType()
export class CreateReportDefinitionInput {
  @Field(() => String, { nullable: false })
  @IsString({ message: 'Must be a string' })
  name!: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  description?: string

  @Field(() => ReportCategoryType, { nullable: false })
  category!: ReportCategoryType

  @Field(() => ReportType, {
    nullable: false,
    description: 'Generation type',
  })
  @IsEnum(ReportType)
  type!: ReportType

  @Field(() => ReportGranularityType, { nullable: false })
  @IsEnum(ReportGranularityType)
  granularity!: ReportGranularityType

  @Field(() => ReportDefinitionFrequencyInput, { nullable: false })
  @ValidateNested()
  frequency: ReportDefinitionFrequencyInput

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  expiryDate?: Date

  @Field(() => ReportDefinitionScopeInput, { nullable: false })
  scope!: ReportDefinitionScopeInput

  @Field(() => [String], { nullable: true })
  @IsEmail({}, { each: true })
  @IsOptional()
  emails?: string[]

  @Field(() => ReportAggregatedBy, {
    nullable: true,
    description: 'Report Aggregated By',
  })
  aggregatedBy?: ReportAggregatedBy
}
