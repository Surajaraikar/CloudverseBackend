import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class DatabricksLogDeliveryConfigurationScript {
  @Field(() => String)
  callbackToken: string

  @Field(() => String)
  logDeliveryConfigurationScript: string
}
