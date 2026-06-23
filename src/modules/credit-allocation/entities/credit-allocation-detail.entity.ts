import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import {
  IsInt,
  IsPositive,
  IsOptional,
  IsString,
  IsEnum,
} from 'class-validator'

@ObjectType()
export class PerspectiveConfig {
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Field(() => Int, { nullable: true })
  id?: number

  @IsOptional()
  @IsInt()
  @IsPositive()
  @Field(() => Int, { nullable: true })
  allocatedId?: number

  @IsOptional()
  @IsInt()
  @IsPositive()
  @Field(() => Int, { nullable: true })
  categoryId?: number

  @IsOptional()
  @Field(() => Float, { nullable: true })
  shareOnDemandCost?: number

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  name: string

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  allocatedType?: string

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  allocatedUnit?: string

  @IsOptional()
  @IsString()
  @Field(() => Float, { nullable: true })
  allocatedAmount?: number

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  logo?: string

  @IsOptional()
  @Field(() => Float, { nullable: true })
  onDemandCostInUsd?: number
}

@ObjectType()
export class PaginatedPerspectiveConfig extends PaginatedAbstraction(
  PerspectiveConfig,
) {}

@ObjectType()
export class CreditAllocationDetailEntity {
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Field(() => Int)
  creditId: number

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  creditName?: string

  @IsOptional()
  @Field(() => Float, { nullable: true })
  amountInUsd?: number

  @IsOptional()
  @Field(() => Float, { nullable: true })
  perspectiveOndemandCost?: number

  @IsOptional()
  @IsEnum(CloudProvider)
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @Type(() => PaginatedPerspectiveConfig)
  @Field(() => PaginatedPerspectiveConfig)
  perspectiveConfigs: PaginatedPerspectiveConfig
}
