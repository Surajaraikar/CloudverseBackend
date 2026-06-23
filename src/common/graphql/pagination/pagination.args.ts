import { PaginationConstant } from '@common/constants/pagination.constant'
import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import {
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Max,
} from 'class-validator'

@InputType()
export class ModalUniqueInput {
  @Field(() => Int, { nullable: false })
  @IsPositive()
  @IsNotEmpty()
  id!: number
}

@ArgsType()
export class PaginationArgs {
  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  search?: string

  @Field(() => ModalUniqueInput, { nullable: true })
  cursor?: ModalUniqueInput

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_TAKE,
  })
  @Max(1000)
  @IsOptional()
  take?: number

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_SKIP,
  })
  @IsOptional()
  skip?: number
}
