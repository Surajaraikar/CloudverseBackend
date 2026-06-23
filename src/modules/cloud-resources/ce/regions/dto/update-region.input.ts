import { CreateRegionInput } from './create-region.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateRegionInput extends PartialType(CreateRegionInput) {
  @Field(() => Int)
  id: number
}
