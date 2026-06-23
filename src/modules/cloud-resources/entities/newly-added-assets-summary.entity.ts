import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class NewlyAddedAssetsSummary {
  @Field(() => Int, { nullable: false })
  newAssetCount: number

  @Field(() => Int, { nullable: false })
  totalAssetCount: number

  @Field(() => Int, { nullable: false })
  providerCount: number

  @Field(() => Int, { nullable: false })
  accountCount: number
}
