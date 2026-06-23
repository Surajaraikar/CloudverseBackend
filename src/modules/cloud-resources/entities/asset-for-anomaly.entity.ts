import { ObjectType } from '@nestjs/graphql'
import { AnomalyResourceData } from './anomaly-resource-data.entity'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'

@ObjectType()
export class PaginatedAssetDetailsForAnomaly extends PaginatedAbstraction(
  AnomalyResourceData,
) {}
