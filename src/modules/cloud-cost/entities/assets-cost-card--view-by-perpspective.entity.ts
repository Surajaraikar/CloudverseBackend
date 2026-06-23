import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AssetCostCardViewByPerspective {
  @Field(() => String)
  category: string

  @Field(() => Float)
  currentCost: number

  @Field(() => Float)
  prevCost: number
}
