import { Field, Int, ObjectType, PartialType } from '@nestjs/graphql'
import { Integration } from './integration.entity'

@ObjectType()
export class MultipleIntegration extends PartialType(Integration) {
  @Field(() => String, { nullable: true })
  message?: string

  @Field(() => Int, { nullable: true })
  statusCode?: number

  @Field(() => String, { nullable: true })
  error?: string

  @Field(() => Boolean, { nullable: true })
  success?: boolean
}
