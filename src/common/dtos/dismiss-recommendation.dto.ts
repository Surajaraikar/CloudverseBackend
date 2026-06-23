import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty, IsNumber, IsString } from 'class-validator'

@InputType()
export class DismissRecommendationDto {
  @IsNotEmpty()
  @IsNumber()
  @Field(() => Number)
  recommendationId: number

  @IsNotEmpty()
  @IsString()
  @Field(() => String)
  reason: string
}
