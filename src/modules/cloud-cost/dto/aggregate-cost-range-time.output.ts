import GraphQLJSON, { GraphQLJSONObject } from 'graphql-type-json'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { DateRange } from '@common/entities/date-range.entity'

@ObjectType()
export class RMSEOutput {
  @Field(() => Float, {
    nullable: true,
    description: 'The value Root-mean-square deviation of the tenant',
  })
  value?: number | null
}

@ObjectType()
export class AggregateCostRangeTimeOutput {
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfCurrent?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfLastMonth?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfCurrentPrediction?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfLastMonthPrediction: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  averageOfLast3Months?: number

  @Field(() => [GraphQLJSONObject], { nullable: true })
  totalByProvider?: [object]

  @Field(() => RMSEOutput, {
    nullable: true,
    description: 'Number display Root-mean-square deviation of the tenant',
  })
  rmse?: RMSEOutput

  @Field(() => CurrencyUnit, { nullable: true })
  @IsOptional()
  currencyUnit?: CurrencyUnit

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  totalOfSaving?: number

  @Field(() => Int, { nullable: true, defaultValue: 0 })
  numberOfRecommendation?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  forecast?: number

  @Field(() => GraphQLJSON, { nullable: true })
  prevPeriod?: DateRange
}
