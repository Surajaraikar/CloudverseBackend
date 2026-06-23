import { Field, InputType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationResourceTypeEnum } from '@common/enums/recommendation-resource-type.enum'

@InputType()
export class RecommendationFilterByProviderInput {
  @Field(() => RecommendationResourceTypeEnum, { nullable: true })
  @IsOptional()
  resourceType?: RecommendationResourceTypeEnum

  @Field(() => CloudProvider, { nullable: true })
  @IsOptional()
  provider?: CloudProvider
}
