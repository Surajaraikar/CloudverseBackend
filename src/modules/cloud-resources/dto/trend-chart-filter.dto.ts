import { IsOptional } from 'class-validator'
import { Field, InputType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@InputType()
export class AssetTrendChartQueryFilterDto {
  @IsOptional()
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider
}
