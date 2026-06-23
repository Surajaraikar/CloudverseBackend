import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsString } from 'class-validator'

@ArgsType()
export class SyncAwsResourceTagCurDto {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  orgId: number

  @Field(() => String, { nullable: false })
  @IsString()
  curBucket: string

  @Field(() => String, { nullable: true })
  @IsString()
  reportPrefix: string

  @Field(() => String, { nullable: false })
  @IsString()
  @IsOptional()
  awsAccessKeyId?: string

  @Field(() => String, { nullable: false })
  @IsString()
  @IsOptional()
  awsSecretAccessKey?: string
}
