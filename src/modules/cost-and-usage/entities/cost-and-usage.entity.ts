import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator'
import { CloudProvider } from '@prisma/client'

@ObjectType()
export class CostAndUsageLineItem {
  @Field(() => String)
  @IsString()
  id: string

  @Field(() => String)
  @IsString()
  accountId: string

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  resourceId?: string

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  serviceName?: string

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  operation?: string

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  type?: string

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  region?: string

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  usageAmount?: number

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  usageUnit?: string

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  rawCost?: number

  @Field(() => Float, { nullable: true })
  @IsNumber()
  @IsOptional()
  netUnblendedCost?: number

  @Field(() => String)
  @IsString()
  currency: string

  @Field(() => Date)
  @IsDate()
  startDate: Date

  @Field(() => Date)
  @IsDate()
  endDate: Date
}

export class CostAndUsageInstance {
  cloud_identity: string
  resourceId: string
  resourceName: string
  serviceName: string
  zone: string
  region: string
  provider: string
}

@ObjectType()
export class PaginatedCostAndUsageLineItems extends PaginatedAbstraction(
  CostAndUsageLineItem,
) {}
