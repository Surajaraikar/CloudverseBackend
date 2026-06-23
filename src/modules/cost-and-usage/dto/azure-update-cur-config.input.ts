import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class AzureUpdateCurConfigInput {
  @Field(() => Int, { nullable: false })
  integrationId!: number

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  storageAccount?: string

  @Field(() => String, { nullable: true })
  storageContainer?: string

  @Field(() => String, { nullable: true })
  storageDirectory?: string

  @Field(() => String, { nullable: true })
  type?: string
}
