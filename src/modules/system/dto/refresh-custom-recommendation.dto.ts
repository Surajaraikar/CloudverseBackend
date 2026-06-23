import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class RefreshCustomRecommendationDto {
  @Field(() => [Int], { nullable: true })
  orgIds?: number[]
}
