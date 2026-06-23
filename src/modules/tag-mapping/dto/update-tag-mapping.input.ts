import { CreateTagMappingInput } from './create-tag-mapping.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateTagMappingInput extends PartialType(CreateTagMappingInput) {
  @Field(() => Int)
  id: number
}
