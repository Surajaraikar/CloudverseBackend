import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class SavingsPlanEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  identity: string

  @Field(() => String)
  integrationName: string

  @Field(() => String, { nullable: true })
  displayName: string

  @Field(() => String, { nullable: true })
  integrationId?: string

  @Field(() => String)
  type: string

  @Field(() => String, { nullable: true })
  instanceFamily?: string

  @Field(() => Float, { nullable: true })
  commitment?: number

  @Field(() => Float, { nullable: true })
  cores?: number

  @Field(() => Float, { nullable: true })
  memory?: number

  @Field(() => Float, { nullable: true })
  disks?: number

  @Field(() => Float, { nullable: true })
  gpus?: number

  @Field(() => Boolean, { nullable: true })
  isAutoRenew?: boolean

  @Field(() => Float, { nullable: true })
  utilizationPercent?: number

  @Field(() => Float, { nullable: true })
  netSavings?: number

  @Field(() => String)
  state: string

  @Field(() => String, { nullable: true })
  region?: string
}

@ObjectType()
export class PaginatedSavingsPlanEntity extends PaginatedAbstraction(
  SavingsPlanEntity,
) {}
