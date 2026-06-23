import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class UntaggedAssetOverview {
  @Field(() => Float)
  untaggedCount: number

  @Field(() => Float)
  totalAsset: number

  @Field(() => Float)
  totalCloudProvider: number

  @Field(() => Float)
  totalAccount: number
}
