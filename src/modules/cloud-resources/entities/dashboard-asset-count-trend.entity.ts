import { Field, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class DashboardAssetCountTrendEntity {
  @Field(() => CloudProvider)
  provider: CloudProvider

  @Field(() => Int)
  count: number

  @Field(() => Date)
  date: Date
}
