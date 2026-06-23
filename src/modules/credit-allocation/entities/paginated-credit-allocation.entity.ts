import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { CreditAllocationEntity } from './credit-allocation.entity'

@ObjectType()
export class PaginatedCreditAllocation extends PaginatedAbstraction(
  CreditAllocationEntity,
) {}
