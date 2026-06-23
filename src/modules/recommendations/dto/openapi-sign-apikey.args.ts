import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class OpenApiSignApiKeyArgs {
  @Field(() => Int)
  orgId: number
}
