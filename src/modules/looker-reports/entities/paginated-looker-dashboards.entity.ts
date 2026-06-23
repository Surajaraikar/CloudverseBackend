import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { LookerReportEntity } from './looker-report.entity'

@ObjectType()
export class PaginatedLookerDashboards extends PaginatedAbstraction(
  LookerReportEntity,
) {}
