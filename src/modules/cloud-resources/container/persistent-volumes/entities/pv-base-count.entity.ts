import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class BaseCountPV {
  @Field(() => Int)
  totalPV: number

  @Field(() => Int)
  totalPVBound: number

  @Field(() => Int)
  totalPVUnbound: number
}
