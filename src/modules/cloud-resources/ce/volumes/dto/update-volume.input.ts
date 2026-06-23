import { CreateVolumeInput } from './create-volume.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateVolumeInput extends PartialType(CreateVolumeInput) {
  @Field(() => Int)
  id: number
}
