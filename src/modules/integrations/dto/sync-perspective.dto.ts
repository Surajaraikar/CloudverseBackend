import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator'

@ArgsType()
export class SyncPerspectiveDto {
  @Field(() => Int, { nullable: false })
  @IsInt()
  orgId: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  from?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  to?: string

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  isGetFromConsole?: boolean
}
