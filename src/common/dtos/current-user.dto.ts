import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator'
import { Transform } from 'class-transformer'
import { Field } from '@nestjs/graphql'

export class CurrentUserDto {
  @Field(() => String, { nullable: false })
  @Transform(({ value }) => +value)
  @IsPositive()
  @IsNotEmpty()
  userId: number

  @Field(() => String, { nullable: true })
  @Transform(({ value }) => +value)
  @IsPositive()
  @IsNotEmpty()
  organizationId: number

  @IsString()
  @IsOptional()
  name?: string

  @IsEmail()
  @IsOptional()
  email?: string

  @IsString()
  @IsOptional()
  localeCode?: string

  @IsString()
  @IsOptional()
  currencyCode?: string

  @IsString()
  @IsOptional()
  authorization?: string

  @IsString()
  @IsOptional()
  userAgent?: string

  requestId: string

  @IsString()
  @IsOptional()
  userName?: string

  @IsOptional()
  correlationId?: string | number

  @IsOptional()
  'x-transaction-id'?: string

  @IsOptional()
  'x-request-id'?: string

  @IsOptional()
  'x-sub-request-id'?: string
}
