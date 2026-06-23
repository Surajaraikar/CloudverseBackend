import { ObjectType, Field } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@ObjectType()
export class DataTransferDashboardEntity {
  @Field(() => String, { nullable: false })
  provider!: string

  @IsString()
  @Field(() => String, { nullable: false })
  dashboardId: string
}
