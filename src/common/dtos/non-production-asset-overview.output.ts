import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class NonProductionAssetOverview {
  @Field(() => Float)
  nonProductionCount: number

  @Field(() => Float)
  totalAsset: number

  @Field(() => Float)
  totalCloudProvider: number

  @Field(() => Float)
  totalAccount: number
}
