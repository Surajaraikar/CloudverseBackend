import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class AssetStatsDto {
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @Field(() => Int, { nullable: true })
  drilldownId?: number

  @Field(() => Boolean, { nullable: true })
  groupByProvider?: boolean
}
