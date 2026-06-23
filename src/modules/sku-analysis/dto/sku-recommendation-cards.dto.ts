import { ArgsType, Field } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SkuServiceType } from '../enums/sku-analysis.enums'

@ArgsType()
export class SkuRecommendationCardsDto {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => SkuServiceType, { nullable: false })
  serviceType: SkuServiceType
}
