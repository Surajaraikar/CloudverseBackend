import { ArgsType, Field } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ArgsType()
export class SkuAnalysisOverviewDto {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider
}
