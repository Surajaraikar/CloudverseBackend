import { Field, Int, Float, ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'

@ObjectType()
export class ReservationItemEntity {
  @Field(() => Int)
  id: number

  @Field(() => String, { nullable: true })
  subscriptionId?: string

  @Field(() => String, { nullable: true })
  accountName?: string

  @Field(() => String, { nullable: true })
  service?: string

  @Field(() => String, { nullable: true })
  instanceType?: string

  @Field(() => Float, { nullable: true })
  hoursPurchased?: number

  @Field(() => Float, { nullable: true })
  hoursUsed?: number

  @Field(() => Float, { nullable: true })
  percentage?: number

  @Field(() => Float, { nullable: true })
  netSavings?: number

  @Field(() => String, { nullable: true })
  status?: string

  @Field(() => String, { nullable: true })
  scope?: string

  @Field(() => String, { nullable: true })
  reservationName?: string

  @Field(() => Int, { nullable: true })
  numberOfInstances?: number
}

@ObjectType()
export class PaginatedReservationList extends PaginatedAbstraction(
  ReservationItemEntity,
) {}
