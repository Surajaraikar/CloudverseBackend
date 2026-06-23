import { ObjectType, Field } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@ObjectType()
export class DownloadLookerDashboardEntity {
  @IsString()
  @Field(() => String, { nullable: false })
  url!: string
}
