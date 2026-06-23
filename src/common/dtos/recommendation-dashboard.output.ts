import { Field, ObjectType } from '@nestjs/graphql'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { TopGroupRecommendation } from './recommendation-top-group.output'

@ObjectType()
export class RecommendationDashboard {
  @Field(() => CurrencyUnit)
  currencyUnit: CurrencyUnit

  @Field(() => Number)
  totalCloudVersePotentialSavings: number

  @Field(() => Number)
  totalCloudVerseRecommendations: number

  @Field(() => Number)
  totalCspPotentialSavings: number

  @Field(() => Number)
  totalCspRecommendations: number

  @Field(() => [TopGroupRecommendation])
  topGroupRecommendations: TopGroupRecommendation[]
}
