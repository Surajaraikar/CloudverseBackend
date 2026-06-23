import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsNumber, IsString } from 'class-validator'

@ArgsType()
export class SyncAwsCloudWatchDto {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  orgId: number

  @Field(() => String, { nullable: false })
  @IsString()
  region: string

  @Field(() => [String], { nullable: false })
  @IsString({ each: true })
  tags: string[]
}
