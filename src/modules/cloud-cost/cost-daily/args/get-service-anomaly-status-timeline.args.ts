import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsDate, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator'

@ArgsType()
export class GetServiceAnomalyStatusTimelineArgs {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  integrationId?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  identity?: string

  @Field(() => String)
  @IsString()
  @IsNotEmpty()
  serviceName: string

  @Field(() => Date)
  @IsDate()
  date: Date

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(0)
  offset?: number

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  limit?: number
} 
