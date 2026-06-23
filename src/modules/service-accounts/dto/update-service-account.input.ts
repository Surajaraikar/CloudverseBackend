import { CreateServiceAccountInput } from './create-service-account.input'
import { InputType, Field, Int, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateServiceAccountInput extends PartialType(
  CreateServiceAccountInput,
) {
  @Field(() => Int)
  id: number
}
