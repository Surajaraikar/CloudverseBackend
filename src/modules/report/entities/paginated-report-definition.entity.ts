import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ReportDefinitionEntity } from './report-definition.entity'

@ObjectType()
export class PaginatedReportDefinition extends PaginatedAbstraction(
  ReportDefinitionEntity,
) {}
