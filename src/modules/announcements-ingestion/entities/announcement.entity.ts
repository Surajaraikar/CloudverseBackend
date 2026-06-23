import { Field, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class AnnouncementEntity {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => CloudProvider, { nullable: false })
  provider!: CloudProvider

  @Field(() => String, { nullable: false })
  service!: string

  @Field(() => String, { nullable: false })
  title!: string

  @Field(() => String, { nullable: false })
  url!: string

  @Field(() => Date, { nullable: false })
  publishedAt!: Date

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => String, { nullable: true })
  summary?: string
}
