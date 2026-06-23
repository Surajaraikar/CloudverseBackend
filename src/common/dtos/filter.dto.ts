import { Field, InputType, Int } from '@nestjs/graphql'
import {
  IsEnum,
  IsInt,
  IsDate,
  IsOptional,
  IsString,
  Length,
} from 'class-validator'
import { CloudProvider } from '../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { IntegrationStatus } from '../../@generated/prisma-nestjs-graphql/prisma/integration-status.enum'
import { ResourceDataState } from '../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceTypeEnum } from '../enums/resource-types.enum'

@InputType()
export class FilterDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @IsString()
  @Length(1, 200)
  @Field(() => String, { nullable: true })
  resourceName?: string

  @IsOptional()
  @IsEnum(CloudProvider, { each: true })
  @Field(() => [CloudProvider], { nullable: true })
  provider?: CloudProvider[]

  @IsOptional()
  @IsString({ each: true })
  @Field(() => [String], { nullable: true })
  region?: string[]

  @IsOptional()
  @IsString({ each: true })
  @Field(() => [String], { nullable: true })
  zone?: string[]

  @IsOptional()
  @IsEnum(ResourceTypeEnum, { each: true })
  @Field(() => [ResourceTypeEnum], { nullable: true })
  resourceType?: ResourceTypeEnum[]

  @IsOptional()
  @Field(() => [String], { nullable: true })
  instanceType?: string[]

  @IsOptional()
  @IsInt({ each: true })
  @Field(() => [Int], { nullable: true })
  department?: number[]

  @IsOptional()
  @IsInt({ each: true })
  @Field(() => [Int], { nullable: true })
  integrationId?: number[]

  @IsOptional()
  @IsEnum(ResourceDataState, { each: true })
  @Field(() => [ResourceDataState], { nullable: true })
  resourceState?: ResourceDataState[]

  @IsOptional()
  @IsInt({ each: true })
  @Field(() => [Int], { nullable: true })
  tag?: number[]

  @IsOptional()
  @IsEnum(IntegrationStatus, { each: true })
  @Field(() => [IntegrationStatus], { nullable: true })
  integrationStatus?: IntegrationStatus[]

  @IsOptional()
  @IsDate({ each: true })
  @Field(() => [Date], { nullable: true })
  createdDateRange?: Date[]

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
  createdAt?: Date
}
