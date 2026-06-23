import { IsDate, IsNotEmpty } from 'class-validator'
import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class CostQueryDto {
  @IsDate()
  @IsNotEmpty()
  @Field(() => Date)
  startDate: Date

  @IsDate()
  @IsNotEmpty()
  @Field(() => Date)
  endDate: Date
}
