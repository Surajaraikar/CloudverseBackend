import { ObjectType, Field } from '@nestjs/graphql'
import { IsString, IsOptional, IsDate } from 'class-validator'

@ObjectType()
export class LookerDashboardEntity {
  @IsString()
  @Field(() => String, { nullable: false })
  id!: string

  @IsString()
  @Field(() => String, { nullable: false })
  title!: string

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
  createdAt?: Date

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
  updatedAt?: Date

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
  lastRunAt?: Date

  @IsString()
  @Field(() => String, { nullable: false })
  embedUrl: string
}
