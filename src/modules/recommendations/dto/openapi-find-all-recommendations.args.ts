import { ArgsType, Field, OmitType, Int } from '@nestjs/graphql'
import { FindAllRecommendationsArgs } from './find-all-recommendations.args'

@ArgsType()
export class OpenApiFindAllRecommendationsArgs extends OmitType(
  FindAllRecommendationsArgs,
  ['fromDate', 'toDate'],
) {
  @Field(() => Int, { nullable: false })
  orgId: number
}
