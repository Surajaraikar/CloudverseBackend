import { CloudProvider } from '@prisma/client'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { IsOptional } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class CsAssetEntity {
  @Field(() => Int, { nullable: true })
  id: number

  @Field(() => String, { nullable: true })
  name: string

  @Field(() => String, { nullable: true })
  provider?: CloudProvider

  @Field(() => String, { nullable: true })
  account?: string

  @Field(() => String, { nullable: true })
  category?: string

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  onDemandCost?: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  trueCost?: number

  @IsOptional()
  @Field(() => String, { nullable: true })
  region?: string

  @IsOptional()
  @Field(() => String, { nullable: true })
  resourceState?: string

  @IsOptional()
  @Field(() => [GraphQLJSON], { nullable: true })
  tags?: []
}

@ObjectType()
export class PaginatedCsAssetEntity extends PaginatedAbstraction(
  CsAssetEntity,
) {}
