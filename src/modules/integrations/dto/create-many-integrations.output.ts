import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CreateManyIntegrationsOutput {
  @Field(() => String)
  message: string

  @Field(() => String, { nullable: true })
  serviceAccount?: string
}
