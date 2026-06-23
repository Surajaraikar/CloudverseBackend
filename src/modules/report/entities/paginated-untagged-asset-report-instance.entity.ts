import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '../../../common/abstractions/paginated.abstraction'
import { ReportInstanceEntity } from './report-instance.entity'

@ObjectType()
export class PaginatedUntaggedAssetReportInstance extends PaginatedAbstraction(
  ReportInstanceEntity,
) {}
