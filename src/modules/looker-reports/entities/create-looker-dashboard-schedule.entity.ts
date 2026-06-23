import { ObjectType, Field } from '@nestjs/graphql'
import { IsBoolean } from 'class-validator'

@ObjectType()
export class CreateLookerDashboardScheduleEntity {
  @IsBoolean()
  @Field(() => Boolean, { nullable: false })
  scheduled!: boolean
}
