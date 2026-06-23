import { ArgsType, Field, Int } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SkuRecommendationType } from '../enums/sku-recommendation-type.enum'
import { IsOptional } from 'class-validator'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { SkuServiceType } from '../enums/sku-analysis.enums'

@ArgsType()
export class GetSkuRecommendationsListDto {
  @Field(() => CloudProvider, { nullable: true })
  @IsOptional()
  provider?: CloudProvider

  @Field(() => SkuRecommendationType, { nullable: true })
  @IsOptional()
  type?: SkuRecommendationType

  @Field(() => SkuServiceType, { nullable: true })
  @IsOptional()
  serviceType?: SkuServiceType

  @Field(() => Int, { nullable: true, defaultValue: 0 })
  @IsOptional()
  skip?: number

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  @IsOptional()
  take?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  orderBy?: 'savings' | 'updatedAt'

  @Field(() => OrderDirection, {
    nullable: true,
    defaultValue: OrderDirection['desc'],
  })
  @IsOptional()
  orderDirection?: OrderDirection
}
