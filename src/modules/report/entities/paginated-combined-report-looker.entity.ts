import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { CombinedReportLookerEntity } from './combined-report-looker.entity'

@ObjectType()
export class PaginatedCombinedReportLooker extends PaginatedAbstraction(
  CombinedReportLookerEntity,
) {}
