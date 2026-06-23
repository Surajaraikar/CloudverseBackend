import { RecommendationTypePaasIaasEnum } from '@common/enums/recommendation-types.enum'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsArray, IsOptional } from 'class-validator'

@ArgsType()
export class RecommendationSummaryArgs {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  productId: number

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  recommendationType?: string[]

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}

@ArgsType()
export class RecommendationSummaryIaasPaasArgs {
  @Field(() => RecommendationTypePaasIaasEnum, { nullable: true })
  type: RecommendationTypePaasIaasEnum
}
