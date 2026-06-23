import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsArray, IsEnum } from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

@ArgsType()
export class SyncObservationMetricDto {
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  orgIds?: number[]

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: CloudProvider[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  integrationIds?: number[]

  @Field(() => [String], { nullable: true })
  @IsOptional()
  cloudIds?: string[]

  @Field(() => [ResourceTypeEnum], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsEnum(ResourceTypeEnum, { each: true })
  resourceObservationTypes?: ResourceTypeEnum[]

  @Field(() => String, { nullable: true })
  @IsOptional()
  startDate?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  endDate?: string
}
