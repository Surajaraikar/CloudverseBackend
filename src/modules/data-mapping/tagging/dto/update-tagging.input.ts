import { CreateTaggingInput } from './create-tagging.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateTaggingInput extends PartialType(CreateTaggingInput) {
  @Field(() => Int)
  id: number
}
