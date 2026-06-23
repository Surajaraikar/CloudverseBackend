import { Field, ObjectType, Float } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'

@ObjectType()
export class FinancialAllocationEntity {
  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String)
  type: string

  @Field(() => Float)
  cost: number
}

@ObjectType()
export class PaginatedFinancialAllocation extends PaginatedAbstraction(
  FinancialAllocationEntity,
) {}
