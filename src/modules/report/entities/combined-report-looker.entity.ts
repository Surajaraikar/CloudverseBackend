import { Field, Int, ObjectType } from '@nestjs/graphql'
import { IsBoolean, IsDate, IsString, ValidateIf } from 'class-validator'

@ObjectType()
export class CombinedReportLookerEntity {
  @IsString()
  @Field(() => Int, { nullable: false })
  id!: number

  @IsString()
  @Field(() => String, { nullable: false })
  name: string

  @IsString()
  @Field(() => String, { nullable: false })
  category: string

  @IsString()
  @Field(() => String, { nullable: false })
  type: string

  @IsDate()
  @Field(() => Date, { nullable: false })
  createdAt: Date

  @IsDate()
  @ValidateIf((object, value) => value !== null)
  @Field(() => Date, { nullable: true })
  lastRunAt: Date | null

  @IsBoolean()
  @Field(() => Boolean, { nullable: false })
  hasReportInstances: boolean
}
