import { ArgsType, Field } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@ArgsType()
export class DeleteLookerDashboardInput {
  @Field(() => [String], { nullable: false })
  @IsString({ each: true })
  ids: string[]
}
