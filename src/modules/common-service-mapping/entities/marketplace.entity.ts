import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class MarketPlaceEntity {
  @Field(() => [String], { nullable: false })
  markets: string[]
}
