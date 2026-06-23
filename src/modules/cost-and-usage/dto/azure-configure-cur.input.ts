import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class AzureConfigureCurInput {
  @Field(() => Int, { nullable: false })
  integrationId!: number

  @Field(() => String, { nullable: false })
  name!: string

  @Field(() => String, { nullable: false })
  storageAccount!: string

  @Field(() => String, { nullable: false })
  storageContainer!: string

  @Field(() => String, { nullable: false })
  storageDirectory!: string

  @Field(() => String, { nullable: false })
  type!: string
}
