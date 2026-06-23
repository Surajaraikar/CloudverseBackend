import { Field, InputType, registerEnumType, Int } from '@nestjs/graphql'
import { CostAnalyticSummaryInput } from './cost-analytic-summary.dto'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { IsOptional } from 'class-validator'

enum CostAnalyticOrderField {
  name = 'name',
  diff = 'diff',
  id = 'id',
  prev = 'prev',
  current = 'current',
  provider = 'provider',
}

@InputType()
class CostAnalyticOrderBy {
  @Field(() => CostAnalyticOrderField, {
    defaultValue: CostAnalyticOrderField.current,
  })
  field: CostAnalyticOrderField

  @Field(() => SortOrder, {
    defaultValue: SortOrder.desc,
  })
  direction: SortOrder
}

@InputType()
export class CostAnalyticByIntegrationInput extends CostAnalyticSummaryInput {
  @Field(() => CostAnalyticOrderBy, {
    defaultValue: {
      field: CostAnalyticOrderField.current,
      direction: SortOrder.desc,
    },
  })
  orderBy: CostAnalyticOrderBy

  @Field(() => Int, { defaultValue: 10 })
  take: number

  @Field(() => Int, { defaultValue: 0 })
  skip: number

  @Field(() => Boolean, { defaultValue: false })
  isFetchAll: boolean

  @IsOptional()
  @Field(() => Int, { nullable: true })
  perspectiveId?: number

  @IsOptional()
  @Field(() => String, { nullable: true })
  searchName?: string

  @IsOptional()
  @Field(() => Boolean, { nullable: true, defaultValue: false })
  isCommonService?: boolean
}

registerEnumType(CostAnalyticOrderField, {
  name: 'CostAnalyticOrderField',
  description: '',
})
