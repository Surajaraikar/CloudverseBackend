import { Field, ObjectType } from '@nestjs/graphql'
import { ReservationDetailEntity } from './reservation-detail.entity'

@ObjectType()
export class ReservationEntity {
  @Field(() => ReservationDetailEntity, { nullable: true })
  detail?: ReservationDetailEntity
}
