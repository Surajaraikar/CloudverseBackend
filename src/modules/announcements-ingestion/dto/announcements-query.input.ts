import { Field, InputType, Int } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@InputType()
export class AnnouncementsQueryInput {
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @Field(() => String, { nullable: true })
  service?: string

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => Int, { nullable: true })
  limit?: number

  @Field(() => Int, { nullable: true })
  offset?: number
}
