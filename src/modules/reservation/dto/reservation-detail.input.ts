import { Field, InputType, Int } from '@nestjs/graphql'
import { IsPositive } from 'class-validator'

@InputType()
export class ReservationDetailInput {
  @Field(() => Int)
  @IsPositive()
  id: number
}
