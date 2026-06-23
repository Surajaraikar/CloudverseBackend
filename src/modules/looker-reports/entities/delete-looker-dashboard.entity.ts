import { ObjectType, Field } from '@nestjs/graphql'
import { IsBoolean } from 'class-validator'

@ObjectType()
export class DeleteLookerDashboardEntity {
  @IsBoolean()
  @Field(() => Boolean, { nullable: false })
  deleted!: boolean
}
