import { CreateInstanceInput } from './create-instance.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateInstanceInput extends PartialType(CreateInstanceInput) {
  @Field(() => Int)
  id: number
}
