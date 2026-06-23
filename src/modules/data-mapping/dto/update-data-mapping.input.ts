import { CreateDataMappingInput } from './create-data-mapping.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateDataMappingInput extends PartialType(
  CreateDataMappingInput,
) {
  @Field(() => Int)
  id: number
}
